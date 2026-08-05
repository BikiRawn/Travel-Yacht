import React, { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 300;

// Pre-generate image paths
const framePaths: string[] = [];
for (let i = 1; i <= TOTAL_FRAMES; i++) {
  const frameNum = String(i).padStart(3, '0');
  framePaths.push(`/yachtclip/ezgif-frame-${frameNum}.webp`);
}

interface SmoothScrollCanvasProps {
  className?: string;
}

export const SmoothScrollCanvas: React.FC<SmoothScrollCanvasProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameIndexRef = useRef<number>(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Preload all 300 frames into memory
  useEffect(() => {
    let isMounted = true;
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let count = 0;

    framePaths.forEach((path, index) => {
      const img = new Image();
      img.src = path;
      img.onload = () => {
        if (!isMounted) return;
        images[index] = img;
        count++;
        setLoadedCount(count);
        if (count === TOTAL_FRAMES) {
          imagesRef.current = images;
          setIsLoaded(true);
        }
      };
      img.onerror = () => {
        if (!isMounted) return;
        count++;
        setLoadedCount(count);
      };
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // Draw frame helper on canvas preserving cover aspect ratio
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[frameIndex];
    if (!img) return;

    const w = canvas.width;
    const h = canvas.height;
    if (w === 0 || h === 0) return;

    // Cover math
    const imgRatio = img.width / img.height;
    const canvasRatio = w / h;
    let drawW: number, drawH: number, offsetX: number, offsetY: number;

    if (canvasRatio > imgRatio) {
      drawW = w;
      drawH = w / imgRatio;
      offsetX = 0;
      offsetY = (h - drawH) / 2;
    } else {
      drawH = h;
      drawW = h * imgRatio;
      offsetX = (w - drawW) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  // Handle Resize & Canvas scaling
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        if (imagesRef.current.length > 0) {
          drawFrame(currentFrameIndexRef.current);
        }
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isLoaded]);

  // Handle scroll loop with smooth lerping (ease)
  useEffect(() => {
    if (!isLoaded) return;

    let animationFrameId: number;
    let targetFrame = 0;
    let currentFrame = 0;

    const updateFrame = () => {
      const scrollTop = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      
      const scrollFraction = Math.min(1, Math.max(0, scrollTop / maxScroll));
      targetFrame = Math.min(TOTAL_FRAMES - 1, Math.floor(scrollFraction * TOTAL_FRAMES));

      currentFrame += (targetFrame - currentFrame) * 0.15;
      const roundedFrame = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(currentFrame)));
      
      currentFrameIndexRef.current = roundedFrame;
      drawFrame(roundedFrame);

      animationFrameId = requestAnimationFrame(updateFrame);
    };

    animationFrameId = requestAnimationFrame(updateFrame);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLoaded]);

  return (
    <div className={`fixed inset-0 w-full h-full pointer-events-none z-0 ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-black flex flex-col items-center justify-center text-white z-50 pointer-events-auto">
          <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mb-4" />
          <p className="tracking-widest text-xs uppercase text-zinc-400 font-medium">
            Loading Experience... {Math.round((loadedCount / TOTAL_FRAMES) * 100)}%
          </p>
        </div>
      )}
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/70 pointer-events-none" />
    </div>
  );
};
