import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface HeroCanvasProps {
  onProgress: (progress: number) => void;
}

const TOTAL_FRAMES = 300;
const ZOOM_FACTOR = 1.0;

const CHAPTERS = [
  { start: 0, end: 74, title: "We Break Ground", subtitle: "Every landmark begins with a single decision." },
  { start: 75, end: 149, title: "We Raise the Structure", subtitle: "Steel and concrete shaped by expert hands." },
  { start: 150, end: 224, title: "We Refine Every Detail", subtitle: "Precision is not a feature — it's our standard." },
  { start: 225, end: 299, title: "We Deliver the Impossible", subtitle: "Your vision. Built to last a century." }
];

export const HeroCanvas: React.FC<HeroCanvasProps> = ({ onProgress }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [activeChapter, setActiveChapter] = useState(0);

  // Preload images
  useEffect(() => {
    let loaded = 0;
    const loadedImages: HTMLImageElement[] = [];
    
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const paddedIndex = String(i).padStart(3, '0');
      img.src = `/images/frames/ezgif-frame-${paddedIndex}.jpg`;
      
      img.onload = () => {
        loaded++;
        onProgress((loaded / TOTAL_FRAMES) * 100);
      };
      
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, [onProgress]);

  // Canvas drawing & Scroll logic
  useEffect(() => {
    if (images.length !== TOTAL_FRAMES) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let currentFrame = -1;
    let animationFrameId: number;

    const drawFrame = (frameIndex: number, force = false) => {
      if (frameIndex === currentFrame && !force) return;

      const img = images[frameIndex];
      if (!img || !img.complete) return;

      currentFrame = frameIndex;

      const canvasW = canvas.width;
      const canvasH = canvas.height;
      const imgW = img.width;
      const imgH = img.height;

      // Object-fit cover logic
      const scale = Math.max(canvasW / imgW, canvasH / imgH) * ZOOM_FACTOR;
      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const drawX = (canvasW - drawW) / 2;
      const drawY = (canvasH - drawH) / 2;

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvasW, canvasH);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      // Update chapter
      const chapterIdx = CHAPTERS.findIndex(c => frameIndex >= c.start && frameIndex <= c.end);
      if (chapterIdx !== -1 && chapterIdx !== activeChapter) {
        setActiveChapter(chapterIdx);
      }
    };

    const getScrollFraction = () => {
      // Container is 600vh. Scroll distance inside it is 500vh (600vh - 100vh viewport)
      const maxScroll = window.innerHeight * 5; 
      return Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      drawFrame(Math.floor(getScrollFraction() * (TOTAL_FRAMES - 1)), true);
    };

    const onScroll = () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => {
        const fraction = getScrollFraction();
        const frame = Math.floor(fraction * (TOTAL_FRAMES - 1));
        drawFrame(frame);
      });
    };

    // Draw initially, and also poll to draw once the first image is loaded if it was missed
    resize();
    const interval = setInterval(() => {
      if (currentFrame === -1 && images[0] && images[0].complete) {
        resize();
      }
      if (images[0] && images[0].complete) clearInterval(interval);
    }, 100);

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      clearInterval(interval);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [images, activeChapter]);

  // Text Animation
  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(textRef.current, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      );
    }
  }, [activeChapter]);

  return (
    <div ref={containerRef} className="relative w-full h-[600vh]">
      <div className="fixed inset-0 w-full h-full z-0 bg-black overflow-hidden flex items-center justify-center">
        <canvas 
          ref={canvasRef} 
          className="w-full h-full block"
        />
        
        {/* Storytelling Text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
        <div className="absolute bottom-12 left-6 right-6 md:bottom-24 md:left-16 lg:left-24 max-w-2xl pointer-events-none">
          <div ref={textRef} key={activeChapter}>
            <h2 className="text-white text-3xl sm:text-5xl md:text-7xl font-heading mb-3 md:mb-4 text-shadow-lg leading-tight">
              {CHAPTERS[activeChapter].title}
            </h2>
            <p className="text-gray-300 text-base sm:text-lg md:text-2xl font-mileast italic text-shadow-md border-l-4 border-amber-500 pl-3 md:pl-4">
              {CHAPTERS[activeChapter].subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
