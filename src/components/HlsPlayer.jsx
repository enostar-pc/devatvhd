import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { Volume2, VolumeX, RotateCcw, Maximize, AlertCircle } from 'lucide-react';
import { getSecureStreamUrl, isSecurityLocked } from '../utils/security';

export const HlsPlayer = ({
  streamUrl = '2c160c043b4f455538214f405a42667e673034d993c5c993acada1c6f6eeefd9fae8a0f7e70a0e1b5f5127683e',
  title = 'Deva TV 24x7 Live Broadcast',
  className = ''
}) => {
  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [locked, setLocked] = useState(() => isSecurityLocked());

  // Listen for runtime DevTools security lock
  useEffect(() => {
    const onLockChange = (e) => {
      const nextLocked = Boolean(e?.detail?.locked);
      setLocked(nextLocked);
      if (nextLocked) {
        if (hlsRef.current) {
          hlsRef.current.destroy();
          hlsRef.current = null;
        }
        const video = videoRef.current;
        if (video) {
          video.pause();
          video.removeAttribute('src');
          video.load();
        }
        setIsPlaying(false);
      }
    };
    window.addEventListener('devatv:security-lock', onLockChange);
    return () => window.removeEventListener('devatv:security-lock', onLockChange);
  }, []);

  // Resolved in-memory stream URL (empty while locked)
  const resolvedUrl = locked ? '' : getSecureStreamUrl(streamUrl);

  // Initialize HLS player
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !resolvedUrl) return;

    setHasError(false);
    setErrorMessage('');

    let hlsInstance = null;

    if (Hls.isSupported()) {
      hlsInstance = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 60,
        manifestLoadingTimeOut: 10000,
        manifestLoadingMaxRetry: 5
      });
      hlsRef.current = hlsInstance;

      hlsInstance.loadSource(resolvedUrl);
      hlsInstance.attachMedia(video);

      hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {
          // Auto-play was blocked without mute
          video.muted = true;
          setIsMuted(true);
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        });
      });

      hlsInstance.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hlsInstance.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hlsInstance.recoverMediaError();
              break;
            default:
              setHasError(true);
              setErrorMessage('Live stream currently reconnecting. Please click reload.');
              hlsInstance.destroy();
              break;
          }
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Native Apple HLS (Safari, iOS, Mac)
      video.src = resolvedUrl;
      const onLoadedMetadata = () => {
        video.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {
          video.muted = true;
          setIsMuted(true);
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        });
      };
      video.addEventListener('loadedmetadata', onLoadedMetadata);

      return () => {
        video.removeEventListener('loadedmetadata', onLoadedMetadata);
      };
    } else {
      setHasError(true);
      setErrorMessage('Your browser does not support HLS video playback.');
    }

    return () => {
      if (hlsInstance) {
        hlsInstance.destroy();
        hlsRef.current = null;
      }
    };
  }, [resolvedUrl]);

  // Volume / Mute toggle
  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  // Reload stream
  const reloadStream = () => {
    const video = videoRef.current;
    if (!video || !resolvedUrl) return;
    setHasError(false);
    setErrorMessage('');

    if (hlsRef.current) {
      hlsRef.current.loadSource(resolvedUrl);
      hlsRef.current.attachMedia(video);
    } else {
      video.src = resolvedUrl;
      video.load();
    }
  };

  // Fullscreen toggle
  const toggleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      video.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div
      onContextMenu={(e) => { e.preventDefault(); e.stopPropagation(); return false; }}
      className={`relative w-full bg-black rounded-xl overflow-hidden shadow-2xl group select-none ${className}`}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        id="liveVideo"
        controls
        autoPlay
        muted
        playsInline
        controlsList="nodownload noplaybackrate noremoteplayback"
        disablePictureInPicture={true}
        disableRemotePlayback={true}
        onContextMenu={(e) => { e.preventDefault(); e.stopPropagation(); return false; }}
        className="w-full h-full object-contain aspect-video bg-black select-none pointer-events-auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
        title={title}
      />

      {/* Floating Mute Reminder Overlay (Click to Unmute) */}
      {isMuted && isPlaying && !hasError && (
        <button
          onClick={toggleMute}
          className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-black/75 hover:bg-black/90 text-white text-xs font-bold border border-white/30 backdrop-blur-sm flex items-center gap-1.5 shadow-lg transition animate-pulse"
          title="Click to Unmute Live Audio"
        >
          <VolumeX className="w-3.5 h-3.5 text-amber-400" />
          <span>Click to Unmute</span>
        </button>
      )}

      {/* Error / Offline Banner */}
      {hasError && (
        <div className="absolute inset-0 bg-[#07112d]/95 z-30 flex flex-col items-center justify-center text-center p-6 text-white">
          <AlertCircle className="w-12 h-12 text-amber-400 mb-3 animate-bounce" />
          <h4 className="text-base font-bold font-heading">Live Broadcast Connecting...</h4>
          <p className="text-xs text-slate-300 mt-1 max-w-md">
            {errorMessage || 'Connecting to Deva TV satellite feed.'}
          </p>
          <button
            onClick={reloadStream}
            className="mt-4 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white text-xs font-bold flex items-center gap-2 shadow-lg transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reload Stream
          </button>
        </div>
      )}
    </div>
  );
};
