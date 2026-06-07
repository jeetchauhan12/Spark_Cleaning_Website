import { useState, useRef, MouseEvent, TouchEvent, ReactNode } from 'react';

interface BeforeAfterSliderProps {
  title: string;
  duration: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeContent: ReactNode;
  afterContent: ReactNode;
}

export default function BeforeAfterSlider({
  title,
  duration,
  beforeLabel = "BEFORE",
  afterLabel = "AFTER",
  beforeContent,
  afterContent,
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage (0 - 100)
  const isDragging = useRef<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = (e: MouseEvent) => {
    isDragging.current = true;
    e.preventDefault();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (e.touches && e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleContainerClick = (e: MouseEvent) => {
    // Prevent moving slider if clicked directly on the handle button to avoid glitches
    if ((e.target as HTMLElement).closest('.slider-handle-button')) return;
    handleMove(e.clientX);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex justify-between items-center px-1">
        <h3 className="font-heading text-lg font-bold text-white">{title}</h3>
        <span className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-white/70">
          {duration}
        </span>
      </div>

      <div
        ref={containerRef}
        onClick={handleContainerClick}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onTouchMove={handleTouchMove}
        onTouchEnd={() => (isDragging.current = false)}
        className="relative aspect-4/3 w-full rounded-2xl overflow-hidden border border-accent/20 shadow-2xl user-select-none cursor-ew-resize group"
      >
        {/* AFTER (Base Layer) */}
        <div className="absolute inset-0 w-full h-full select-none pointer-events-none">
          <span className="absolute top-4 right-4 bg-accent text-bg-primary font-extrabold text-[10px] tracking-wider px-3 py-1 rounded-full z-10 shadow-sm">
            {afterLabel}
          </span>
          {afterContent}
        </div>

        {/* BEFORE (Overlay Layer with dynamic clip-path width) */}
        <div
          className="absolute inset-0 w-full h-full select-none pointer-events-none z-2"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <span className="absolute top-4 left-4 bg-red-500 text-white font-extrabold text-[10px] tracking-wider px-3 py-1 rounded-full z-10 shadow-sm">
            {beforeLabel}
          </span>
          {beforeContent}
        </div>

        {/* SLIDER HANDLE LINE AND BUTTON */}
        <div
          className="absolute top-0 bottom-0 w-[3px] bg-accent z-30 pointer-events-none"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)', filter: 'drop-shadow(0 0 4px rgba(0, 201, 167, 0.4))' }}
        >
          <div
            onMouseDown={handleMouseDown}
            onTouchStart={() => (isDragging.current = true)}
            className="slider-handle-button absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-accent border-2 border-white text-bg-primary font-black text-sm flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95 pointer-events-auto cursor-col-resize"
          >
            ↔
          </div>
        </div>
      </div>
    </div>
  );
}
