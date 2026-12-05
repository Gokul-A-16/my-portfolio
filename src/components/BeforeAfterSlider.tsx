import React, { useState, useRef, useCallback, useEffect } from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        handleMove(e.clientX);
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMove]);

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onTouchMove={handleTouchMove}
      className="relative w-full aspect-video rounded-xl overflow-hidden select-none cursor-ew-resize border border-studio-700 bg-studio-950 group"
    >
      {/* Background / After Image (Full width underneath) */}
      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        loading="lazy"
      />
      
      {/* After Label (Right side) */}
      <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded bg-studio-950/85 backdrop-blur-md border border-cinema-amber/40 font-mono text-[10px] sm:text-xs text-cinema-amber font-semibold">
        {afterLabel}
      </div>

      {/* Foreground / Before Image (Clipped to sliderPosition) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="absolute inset-0 w-full h-full object-cover max-w-none"
          style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
          loading="lazy"
        />
        
        {/* Before Label (Left side) */}
        <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-studio-950/85 backdrop-blur-md border border-studio-700 font-mono text-[10px] sm:text-xs text-studio-300">
          {beforeLabel}
        </div>
      </div>

      {/* Divider Line & Playhead Diamond Handle */}
      <div
        className="absolute top-0 bottom-0 z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Vertical laser line */}
        <div className="w-[2px] h-full bg-cinema-amber shadow-[0_0_10px_#F5A623] -translate-x-1/2" />
        
        {/* Center Grab Handle */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-studio-900 border-2 border-cinema-amber flex items-center justify-center shadow-[0_0_15px_rgba(245,166,35,0.6)] group-hover:scale-110 transition-transform">
          <SlidersHorizontal className="w-3.5 h-3.5 text-cinema-amber" />
        </div>
      </div>

      {/* Scrub hint on bottom */}
      <div className="absolute bottom-2 inset-x-0 text-center pointer-events-none">
        <span className="px-2 py-0.5 rounded-full bg-studio-950/70 backdrop-blur text-[10px] font-mono text-studio-400 opacity-75 group-hover:opacity-100 transition-opacity">
          ◀ Drag to scrub color grade ▶
        </span>
      </div>
    </div>
  );
};

