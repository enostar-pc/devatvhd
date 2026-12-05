import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import defaultSiteData from '../config/siteData.json';
import { buildChannelConfig } from '../config/channelConfig';
import defaultYoutubeData from '../config/youtubeVideos.json';

const ADMIN_DRAFT_KEY = 'devatv_admin_draft';
const ChannelContext = createContext(null);

const readLocalDraft = () => {
  try {
    const raw = localStorage.getItem(ADMIN_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && parsed.name ? parsed : null;
  } catch {
    return null;
  }
};

export const ChannelProvider = ({ children }) => {
  const [bookingService, setBookingService] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Editable Website Configuration State (Bundled defaults -> Live /api/config -> Admin Draft Preview)
  const [rawSiteData, setRawSiteData] = useState(() => readLocalDraft() || defaultSiteData);
  const [isDraftMode, setIsDraftMode] = useState(() => Boolean(readLocalDraft()));

  const config = useMemo(() => buildChannelConfig(rawSiteData), [rawSiteData]);

  // YouTube Auto-Sync State with LocalStorage caching (expires stale cache after 15 minutes)
  const [youtubeVideos, setYoutubeVideos] = useState(() => {
    try {
      const cached = localStorage.getItem('devatv_youtube_cache');
      if (cached) {
        const parsed = JSON.parse(cached);
        const isFresh = parsed?.timestamp && (Date.now() - parsed.timestamp) < 15 * 60 * 1000;
        const sameChannel = !parsed?.channelId || parsed.channelId === defaultSiteData?.youtubeStream?.channelId;
        if (isFresh && sameChannel && parsed?.videos?.length) {
          return parsed.videos;
        }
      }
    } catch {
      // Ignore cache read error
    }
    return defaultYoutubeData.videos || [];
  });

  const [isSyncingYouTube, setIsSyncingYouTube] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState(() => {
    try {
      const cached = localStorage.getItem('devatv_youtube_cache');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.timestamp) {
          return new Date(parsed.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }
      }
    } catch {
      // Ignore cache timestamp error
    }
    return 'Just now';
  });

  // Load live published config from Vercel API (unless admin has an active local draft preview)
  const fetchLiveConfig = useCallback(async (forceApply = false) => {
    try {
      const res = await fetch('/api/config', { signal: AbortSignal.timeout(5000) });
      if (!res.ok) return null;
      const json = await res.json();
      if (json?.ok && json?.data) {
        if (forceApply || !readLocalDraft()) {
          setRawSiteData(json.data);
        }
        return json.data;
      }
    } catch {
      // Fallback to bundled siteData.json when offline or in local Vite dev
    }
    return null;
  }, []);

  useEffect(() => {
    fetchLiveConfig(false);
  }, [fetchLiveConfig]);

  // Calculate current active broadcast or newest live video with useMemo
  const activeLiveVideo = useMemo(() => {
    if (!youtubeVideos || youtubeVideos.length === 0) return null;
    const liveMatch = youtubeVideos.find(
      (v) =>
        v.title.toLowerCase().includes('live') ||
        v.title.includes('நேரலை') ||
        v.title.includes('🔴')
    );
    return liveMatch || youtubeVideos[0];
  }, [youtubeVideos]);

  // Toast notification dispatcher with auto-dismiss
  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  // Admin CMS actions
  const saveAdminDraft = useCallback((nextData) => {
    try {
      localStorage.setItem(ADMIN_DRAFT_KEY, JSON.stringify(nextData));
      setRawSiteData(nextData);
      setIsDraftMode(true);
      showToast('Draft saved locally for instant preview across all pages.', 'success');
    } catch {
      showToast('Unable to save local draft in browser storage.', 'error');
    }
  }, [showToast]);

  const discardAdminDraft = useCallback(async () => {
    try {
      localStorage.removeItem(ADMIN_DRAFT_KEY);
    } catch {
      // Ignore storage error
    }
    setIsDraftMode(false);
    const live = await fetchLiveConfig(true);
    if (!live) {
      setRawSiteData(defaultSiteData);
    }
    showToast('Draft discarded. Restored live website data.', 'info');
  }, [fetchLiveConfig, showToast]);

  const publishSiteData = useCallback(async (nextData) => {
    const res = await fetch('/api/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: nextData })
    });

    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json?.error || `Publish failed (${res.status})`);
    }

    try {
      localStorage.removeItem(ADMIN_DRAFT_KEY);
    } catch {
      // Ignore
    }
    setRawSiteData(nextData);
    setIsDraftMode(false);
    showToast('Published live! Website updates will sync globally in ~30 seconds.', 'success');
    return json;
  }, [showToast]);

  // Helper to parse XML Atom feed (supports namespaced tags like yt:videoId & media:description)
  const parseYouTubeXml = useCallback((xmlString) => {
    try {
      const parser = new DOMParser();
      const xml = parser.parseFromString(xmlString, 'text/xml');
      const entries = xml.getElementsByTagName('entry');
      const parsed = [];
      for (let i = 0; i < entries.length; i += 1) {
        const entry = entries[i];
        const vidId =
          entry.getElementsByTagName('yt:videoId')[0]?.textContent ||
          entry.getElementsByTagNameNS('*', 'videoId')[0]?.textContent ||
          entry.getElementsByTagName('videoId')[0]?.textContent ||
          '';
        const title = entry.getElementsByTagName('title')[0]?.textContent || '';
        const published = entry.getElementsByTagName('published')[0]?.textContent || '';
        const desc = (
          entry.getElementsByTagName('media:description')[0]?.textContent ||
          entry.getElementsByTagNameNS('*', 'description')[0]?.textContent ||
          entry.getElementsByTagName('description')[0]?.textContent ||
          ''
        ).replace(/\s+/g, ' ').trim();
        if (vidId && title) {
          parsed.push({
            id: vidId,
            title,
            url: `https://www.youtube.com/watch?v=${vidId}`,
            embedUrl: `https://www.youtube-nocookie.com/embed/${vidId}`,
            thumbnail: `https://i.ytimg.com/vi/${vidId}/hqdefault.jpg`,
            published,
            description: desc.slice(0, 160) + (desc.length > 160 ? '...' : '')
          });
        }
      }
      return parsed;
    } catch {
      return [];
    }
  }, []);

  // Real-Time YouTube Synchronization with multi-source fallback
  const syncYouTube = useCallback(async (isManual = false) => {
    setIsSyncingYouTube(true);
    const channelId = config.youtubeStream.channelId;
    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;

    let fetched = false;

    const commitVideos = (list, label) => {
      setYoutubeVideos(list);
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setLastSyncTime(timeStr);
      try {
        localStorage.setItem('devatv_youtube_cache', JSON.stringify({
          channelId,
          timestamp: Date.now(),
          videos: list
        }));
      } catch {
        // Ignore storage quota errors
      }
      fetched = true;
      if (isManual) showToast(`Synced ${list.length} videos from @devatvin${label ? ` (${label})` : ''}!`, 'success');
    };

    // Strategy 1: First-party /api/youtube endpoint (Vercel & Hostinger)
    try {
      const res = await fetch(`/api/youtube?channelId=${encodeURIComponent(channelId)}`, {
        signal: AbortSignal.timeout(8000)
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.ok && Array.isArray(data.videos) && data.videos.length > 0) {
          commitVideos(data.videos, '');
        }
      }
    } catch {
      // Fallback to RSS2JSON
    }

    // Strategy 2: RSS2JSON fallback
    if (!fetched) {
      try {
        const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`, {
          signal: AbortSignal.timeout(6000)
        });
        if (res.ok) {
          const data = await res.json();
          if (data.status === 'ok' && data.items && data.items.length > 0) {
            const formatted = data.items.map((item) => {
              const vidId = item.guid ? item.guid.replace('yt:video:', '') : (item.link.match(/v=([^&]+)/)?.[1] || '');
              return {
                id: vidId,
                title: item.title,
                url: item.link,
                embedUrl: `https://www.youtube-nocookie.com/embed/${vidId}`,
                thumbnail: item.thumbnail || `https://i.ytimg.com/vi/${vidId}/hqdefault.jpg`,
                published: item.pubDate,
                description: item.description ? item.description.replace(/<[^>]*>?/gm, '').slice(0, 160) + '...' : ''
              };
            });

            if (formatted.length > 0) {
              commitVideos(formatted, '');
            }
          }
        }
      } catch {
        // Fallback to AllOrigins proxy
      }
    }

    // Strategy 3: AllOrigins proxy fallback
    if (!fetched) {
      try {
        const res = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(feedUrl)}`, {
          signal: AbortSignal.timeout(6000)
        });
        if (res.ok) {
          const xmlText = await res.text();
          const parsed = parseYouTubeXml(xmlText);
          if (parsed.length > 0) {
            commitVideos(parsed, 'via proxy');
          }
        }
      } catch {
        // Fallback to bundled JSON
      }
    }

    if (!fetched && isManual) {
      showToast('Up-to-date with latest @devatvin schedule.', 'info');
    }

    setIsSyncingYouTube(false);
  }, [config.youtubeStream.channelId, parseYouTubeXml, showToast]);

  // Initial sync deferred until browser idle (keeps initial paint & HLS stream startup snappy) + 3-minute polling
  useEffect(() => {
    let idleHandle = null;
    let fallbackTimer = null;

    if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
      idleHandle = window.requestIdleCallback(() => syncYouTube(false), { timeout: 1500 });
    } else {
      fallbackTimer = setTimeout(() => syncYouTube(false), 0);
    }

    const interval = setInterval(() => {
      syncYouTube(false);
    }, 3 * 60 * 1000);

    return () => {
      if (idleHandle !== null && typeof window !== 'undefined' && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      }
      if (fallbackTimer !== null) {
        clearTimeout(fallbackTimer);
      }
      clearInterval(interval);
    };
  }, [syncYouTube]);

  // Service Booking Handlers
  const openBooking = useCallback((serviceId) => {
    const svc = config.services.find((s) => s.id === serviceId) || config.services[0];
    setBookingService(svc);
  }, [config.services]);

  const closeBooking = useCallback(() => {
    setBookingService(null);
  }, []);

  const contextValue = useMemo(() => ({
    config,
    rawSiteData,
    isDraftMode,
    saveAdminDraft,
    discardAdminDraft,
    publishSiteData,
    fetchLiveConfig,
    bookingService,
    openBooking,
    closeBooking,
    toasts,
    showToast,
    youtubeVideos,
    activeLiveVideo,
    isSyncingYouTube,
    lastSyncTime,
    syncYouTube
  }), [
    config,
    rawSiteData,
    isDraftMode,
    saveAdminDraft,
    discardAdminDraft,
    publishSiteData,
    fetchLiveConfig,
    bookingService,
    openBooking,
    closeBooking,
    toasts,
    showToast,
    youtubeVideos,
    activeLiveVideo,
    isSyncingYouTube,
    lastSyncTime,
    syncYouTube
  ]);

  return (
    <ChannelContext.Provider value={contextValue}>
      {children}
    </ChannelContext.Provider>
  );
};

export const useChannel = () => {
  const context = useContext(ChannelContext);
  if (!context) {
    throw new Error('useChannel must be used within a ChannelProvider');
  }
  return context;
};
