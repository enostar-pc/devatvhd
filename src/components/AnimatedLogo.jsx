import React, { useEffect, useRef } from 'react';

const DEFAULT_SEQUENCE_CONFIG = {
  folder: '/logo-sequence/',
  prefix: 'Pre-comp 1_',
  extension: '.png',
  startFrame: 1,
  totalFrames: 744,
  fps: 25,
  padZeroes: 5
};

// Shared across all AnimatedLogo instances (e.g. Navbar + Footer) to avoid duplicate fetches
const sharedFrameCache = new Map();
const BUFFER_AHEAD = 4;
const MAX_CACHED_FRAMES = 48;

const getFrameUrl = (frameNum, { folder, prefix, extension, padZeroes }) => {
  const pad = padZeroes || 5;
  const numStr = frameNum.toString().padStart(pad, '0');
  return `${folder}${prefix}${numStr}${extension}`;
};

const getOrLoadFrame = (url, onFirstLoad) => {
  const existing = sharedFrameCache.get(url);
  if (existing) {
    // Refresh insertion order for simple LRU eviction
    sharedFrameCache.delete(url);
    sharedFrameCache.set(url, existing);
    return existing;
  }

  const img = new Image();
  img.decoding = 'async';
  img.onerror = () => {
    img.dataset.error = '1';
  };
  if (onFirstLoad) {
    img.onload = () => onFirstLoad(img);
  }
  img.src = url;
  sharedFrameCache.set(url, img);

  while (sharedFrameCache.size > MAX_CACHED_FRAMES) {
    const oldestKey = sharedFrameCache.keys().next().value;
    if (oldestKey === undefined) break;
    sharedFrameCache.delete(oldestKey);
  }

  return img;
};

/**
 * AnimatedLogo Component
 * High-performance, flicker-free canvas playback for sequential frames.
 * Uses a shared image cache, requestAnimationFrame loop (zero React re-renders),
 * and pauses automatically when off-screen or when the browser tab is hidden.
 */
export const AnimatedLogo = ({
  mode = 'sequence', // 'sequence' | 'gif' | 'video' | 'fallback'
  sequenceConfig = DEFAULT_SEQUENCE_CONFIG,
  singleImageSrc = '/logo.gif',
  videoSrc = '/logo.webm',
  className = 'h-14 sm:h-16 xl:h-20 w-auto object-contain',
  alt = 'Deva TV Animated Logo'
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const folder = sequenceConfig?.folder ?? DEFAULT_SEQUENCE_CONFIG.folder;
  const prefix = sequenceConfig?.prefix ?? DEFAULT_SEQUENCE_CONFIG.prefix;
  const extension = sequenceConfig?.extension ?? DEFAULT_SEQUENCE_CONFIG.extension;
  const startFrame = sequenceConfig?.startFrame ?? DEFAULT_SEQUENCE_CONFIG.startFrame;
  const totalFrames = sequenceConfig?.totalFrames ?? DEFAULT_SEQUENCE_CONFIG.totalFrames;
  const fps = sequenceConfig?.fps ?? DEFAULT_SEQUENCE_CONFIG.fps;
  const padZeroes = sequenceConfig?.padZeroes ?? DEFAULT_SEQUENCE_CONFIG.padZeroes;

  useEffect(() => {
    if (mode !== 'sequence') return undefined;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const cfg = { folder, prefix, extension, padZeroes };
    const endFrame = startFrame + totalFrames;
    const frameInterval = 1000 / (fps || 25);

    let currentFrame = startFrame;
    let lastDrawnFrame = -1;
    let lastTimestamp = 0;
    let rafId = null;
    let isVisible = true;
    let isDocumentVisible = typeof document === 'undefined' || !document.hidden;
    let cancelled = false;

    const wrapFrame = (frame) => {
      if (frame >= endFrame) {
        return startFrame + ((frame - startFrame) % totalFrames);
      }
      return frame;
    };

    const drawImage = (img, frameNum) => {
      if (cancelled || !img.complete || img.naturalWidth <= 0) return false;
      if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      lastDrawnFrame = frameNum;
      return true;
    };

    const preloadAhead = (fromFrame) => {
      for (let i = 1; i <= BUFFER_AHEAD; i += 1) {
        const target = wrapFrame(fromFrame + i);
        getOrLoadFrame(getFrameUrl(target, cfg));
      }
    };

    // Always draw frame 1 immediately so logo renders on first paint
    const firstUrl = getFrameUrl(startFrame, cfg);
    const firstImg = getOrLoadFrame(firstUrl, (loadedImg) => {
      if (lastDrawnFrame === -1) {
        drawImage(loadedImg, startFrame);
      }
    });
    if (firstImg.complete && firstImg.naturalWidth > 0) {
      drawImage(firstImg, startFrame);
    }

    const tick = (timestamp) => {
      if (cancelled || !isVisible || !isDocumentVisible) {
        rafId = null;
        return;
      }

      if (!lastTimestamp) {
        lastTimestamp = timestamp;
        preloadAhead(currentFrame);
      }

      const elapsed = timestamp - lastTimestamp;
      if (elapsed >= frameInterval) {
        const nextFrame = wrapFrame(currentFrame + 1);
        const nextUrl = getFrameUrl(nextFrame, cfg);
        const nextImg = getOrLoadFrame(nextUrl);

        if (nextImg.complete && nextImg.naturalWidth > 0) {
          drawImage(nextImg, nextFrame);
          currentFrame = nextFrame;
          lastTimestamp = timestamp - (elapsed % frameInterval);
          preloadAhead(currentFrame);
        } else if (nextImg.dataset?.error === '1') {
          currentFrame = nextFrame;
          lastTimestamp = timestamp;
          preloadAhead(currentFrame);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!cancelled && isVisible && isDocumentVisible && rafId === null) {
        lastTimestamp = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    let observer = null;
    if (typeof IntersectionObserver !== 'undefined' && container) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = Boolean(entry?.isIntersecting);
          if (isVisible) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(container);
    } else {
      startLoop();
    }

    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      if (isDocumentVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelled = true;
      stopLoop();
      if (observer) observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [mode, folder, prefix, extension, startFrame, totalFrames, fps, padZeroes]);

  // Mode 1: High-Performance Canvas Image Sequence (Flicker-Free)
  if (mode === 'sequence') {
    return (
      <div ref={containerRef} className={`relative flex items-center justify-center shrink-0 ${className}`}>
        <canvas
          ref={canvasRef}
          width={500}
          height={281}
          className="max-h-full max-w-full h-full w-auto object-contain select-none pointer-events-none drop-shadow-md"
          aria-label={alt}
        />
        <span className="sr-only">{alt}</span>
      </div>
    );
  }

  // Mode 2: Single Animated GIF / WebP
  if (mode === 'gif') {
    return (
      <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
        <img src={singleImageSrc} alt={alt} className="h-full w-auto object-contain" decoding="async" />
      </div>
    );
  }

  // Mode 3: Video
  if (mode === 'video') {
    return (
      <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
        <video src={videoSrc} autoPlay loop muted playsInline className="h-full w-auto object-contain" />
      </div>
    );
  }

  // Fallback
  return (
    <div className={`rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center text-brand-darkNavy shadow-lg ${className}`}>
      <span className="text-xl font-black">✝</span>
    </div>
  );
};
