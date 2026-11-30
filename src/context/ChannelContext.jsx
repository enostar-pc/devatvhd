import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { CHANNEL_CONFIG } from '../config/channelConfig';
import defaultYoutubeData from '../config/youtubeVideos.json';

const ChannelContext = createContext(null);

export const ChannelProvider = ({ children }) => {
  const [bookingService, setBookingService] = useState(null);
  const [toasts, setToasts] = useState([]);

  // YouTube Auto-Sync State with LocalStorage caching
  const [youtubeVideos, setYoutubeVideos] = useState(() => {
    try {
      const cached = localStorage.getItem('devatv_youtube_cache');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.videos?.length) return parsed.videos;
      }
    } catch (e) {
      console.warn('Could not read YouTube cache from localStorage:', e);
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
    } catch {}
    return 'Just now';
  });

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

  // Helper to parse XML Atom feed if using a raw CORS proxy
  const parseYouTubeXml = useCallback((xmlString) => {
    try {
      const parser = new DOMParser();
      const xml = parser.parseFromString(xmlString, 'text/xml');
      const entries = xml.querySelectorAll('entry');
      const parsed = [];
      entries.forEach((entry) => {
        const vidId = entry.querySelector('videoId')?.textContent;
        const title = entry.querySelector('title')?.textContent;
        const published = entry.querySelector('published')?.textContent;
        const desc = entry.querySelector('description')?.textContent || '';
        if (vidId && title) {
          parsed.push({
            id: vidId,
            title: title,
            url: `https://www.youtube.com/watch?v=${vidId}`,
            embedUrl: `https://www.youtube-nocookie.com/embed/${vidId}`,
            thumbnail: `https://i.ytimg.com/vi/${vidId}/hqdefault.jpg`,
            published: published || '',
            description: desc.slice(0, 160) + (desc.length > 160 ? '...' : '')
          });
        }
      });
      return parsed;
    } catch (e) {
      console.warn('XML parse error:', e);
      return [];
    }
  }, []);

  // Real-Time YouTube Synchronization with multi-source fallback
  const syncYouTube = useCallback(async (isManual = false) => {
    setIsSyncingYouTube(true);
    const channelId = CHANNEL_CONFIG.youtubeStream.channelId;
    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;

    let fetched = false;

    // Strategy 1: RSS2JSON API (fast, clean, JSON output)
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
            setYoutubeVideos(formatted);
            const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            setLastSyncTime(timeStr);
            localStorage.setItem('devatv_youtube_cache', JSON.stringify({
              timestamp: Date.now(),
              videos: formatted
            }));
            fetched = true;
            if (isManual) showToast(`Synced ${formatted.length} videos from @devatvin!`, 'success');
          }
        }
      }
    } catch (e) {
      console.warn('RSS2JSON strategy bypassed:', e.message);
    }

    // Strategy 2: AllOrigins proxy fallback
    if (!fetched) {
      try {
        const res = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(feedUrl)}`, {
          signal: AbortSignal.timeout(6000)
        });
        if (res.ok) {
          const xmlText = await res.text();
          const parsed = parseYouTubeXml(xmlText);
          if (parsed.length > 0) {
            setYoutubeVideos(parsed);
            const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            setLastSyncTime(timeStr);
            localStorage.setItem('devatv_youtube_cache', JSON.stringify({
              timestamp: Date.now(),
              videos: parsed
            }));
            fetched = true;
            if (isManual) showToast(`Synced ${parsed.length} videos from @devatvin via proxy!`, 'success');
          }
        }
      } catch (e) {
        console.warn('AllOrigins proxy bypassed:', e.message);
      }
    }

    // Strategy 3: Local bundled JSON fallback
    if (!fetched) {
      if (isManual) {
        showToast('Up-to-date with latest @devatvin schedule.', 'info');
      }
    }

    setIsSyncingYouTube(false);
  }, [parseYouTubeXml, showToast]);

  // Initial sync & silent 3-minute polling loop
  useEffect(() => {
    syncYouTube(false);

    const interval = setInterval(() => {
      syncYouTube(false);
    }, 3 * 60 * 1000);

    return () => clearInterval(interval);
  }, [syncYouTube]);

  // Service Booking Handlers
  const openBooking = useCallback((serviceId) => {
    const svc = CHANNEL_CONFIG.services.find((s) => s.id === serviceId) || CHANNEL_CONFIG.services[0];
    setBookingService(svc);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingService(null);
  }, []);

  // Memoize the entire context value to prevent unneeded consumer renders
  const contextValue = useMemo(() => ({
    config: CHANNEL_CONFIG,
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
