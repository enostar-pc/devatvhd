import React, { useState, useEffect, useRef } from 'react';

/**
 * AnimatedLogo Component
 * High-performance, flicker-free canvas playback for sequential frames.
 * Eliminates DOM image replacement blinking/flashes on high-refresh monitors.
 */
export const AnimatedLogo = ({
  mode = 'sequence', // 'sequence' | 'gif' | 'video' | 'fallback'
  sequenceConfig = {
    folder: '/logo-sequence/',
    prefix: 'Pre-comp 1_',
    extension: '.png',
    startFrame: 1,
    totalFrames: 744,
    fps: 25,
    padZeroes: 5
  },
  singleImageSrc = '/logo.gif',
  videoSrc = '/logo.webm',
  className = "h-14 sm:h-16 xl:h-20 w-auto object-contain",
  alt = "Deva TV Animated Logo"
}) => {
  const [currentFrame, setCurrentFrame] = useState(sequenceConfig.startFrame || 1);
  const canvasRef = useRef(null);
  const imageCacheRef = useRef(new Map());
  const bufferAhead = 30; // Preload 30 frames ahead in memory

  // Formatter for frame numbers with padding (e.g., 1 -> "00001")
  const getFrameFilename = (frameNum) => {
    const pad = sequenceConfig.padZeroes || 5;
    const numStr = frameNum.toString().padStart(pad, '0');
    return `${sequenceConfig.folder}${sequenceConfig.prefix}${numStr}${sequenceConfig.extension}`;
  };

  // Preload frames into Image cache for instant drawing
  useEffect(() => {
    if (mode !== 'sequence') return;

    const total = sequenceConfig.totalFrames || 744;
    const start = sequenceConfig.startFrame || 1;

    for (let i = 0; i < bufferAhead; i++) {
      let targetFrame = currentFrame + i;
      if (targetFrame >= start + total) {
        targetFrame = start + (targetFrame - (start + total));
      }
      if (!imageCacheRef.current.has(targetFrame)) {
        const img = new Image();
        img.src = getFrameFilename(targetFrame);
        imageCacheRef.current.set(targetFrame, img);
      }
    }

    // Clean up frames far behind to manage memory smoothly
    if (imageCacheRef.current.size > 120) {
      for (const [key] of imageCacheRef.current) {
        if (Math.abs(key - currentFrame) > 60) {
          imageCacheRef.current.delete(key);
        }
      }
    }
  }, [currentFrame, mode, sequenceConfig]);

  // Frame ticker timer at 25 FPS
  useEffect(() => {
    if (mode !== 'sequence') return;

    const fps = sequenceConfig.fps || 25;
    const intervalTime = 1000 / fps;
    const start = sequenceConfig.startFrame || 1;
    const total = sequenceConfig.totalFrames || 744;

    const interval = setInterval(() => {
      setCurrentFrame((prev) => {
        const next = prev + 1;
        if (next >= start + total) {
          return start; // Loop seamlessly
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [mode, sequenceConfig]);

  // Draw frame onto hardware-accelerated Canvas (zero flicker, zero blank frames)
  useEffect(() => {
    if (mode !== 'sequence') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const cachedImg = imageCacheRef.current.get(currentFrame);

    const draw = (img) => {
      if (!canvas) return;
      if (canvas.width !== img.naturalWidth && img.naturalWidth > 0) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };

    if (cachedImg && cachedImg.complete && cachedImg.naturalWidth > 0) {
      draw(cachedImg);
    } else {
      const freshImg = new Image();
      freshImg.src = getFrameFilename(currentFrame);
      freshImg.onload = () => {
        imageCacheRef.current.set(currentFrame, freshImg);
        draw(freshImg);
      };
    }
  }, [currentFrame, mode]);

  // Mode 1: High-Performance Canvas Image Sequence (Flicker-Free)
  if (mode === 'sequence') {
    return (
      <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
        <canvas
          ref={canvasRef}
          width={500}
          height={281}
          className="h-full w-auto object-contain select-none pointer-events-none drop-shadow-md"
          aria-label={alt}
        />
        {/* Hidden fallback image for SEO and screen readers */}
        <span className="sr-only">{alt}</span>
      </div>
    );
  }

  // Mode 2: Single Animated GIF / WebP
  if (mode === 'gif') {
    return (
      <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
        <img src={singleImageSrc} alt={alt} className="h-full w-auto object-contain" />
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
