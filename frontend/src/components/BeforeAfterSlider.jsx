import React, { useState, useRef } from 'react';
import { ArrowLeftRight } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeImage = "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=1200",
  afterImage = "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1200",
  beforeTitle = "Before Restoration",
  afterTitle = "After Ecological Rejuvenation",
  location = "Pudukkottai Oorani Water Body"
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between text-xs sm:text-sm font-medium text-gray-600 px-1">
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
          <span>{beforeTitle}</span>
        </span>
        <span className="text-[#2d6a4f] font-semibold">{location}</span>
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span>{afterTitle}</span>
        </span>
      </div>

      <div
        ref={containerRef}
        className="relative w-full h-[320px] sm:h-[450px] rounded-2xl overflow-hidden select-none cursor-ew-resize shadow-2xl border-2 border-white/80"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Background layer) */}
        <img
          src={afterImage}
          alt={afterTitle}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before Image (Clipped layer on left) */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage}
            alt={beforeTitle}
            className="absolute inset-0 h-full max-w-none object-cover"
            style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
          />
        </div>

        {/* Overlay Labels */}
        <span className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider">
          {beforeTitle}
        </span>
        <span className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-[#1b4332]/80 backdrop-blur-md text-[#74c69d] text-xs font-semibold uppercase tracking-wider border border-[#52b788]/30">
          {afterTitle}
        </span>

        {/* Divider Handle */}
        <div
          className="absolute inset-y-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10 flex items-center justify-center pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="w-10 h-10 rounded-full bg-white text-[#1b4332] shadow-xl flex items-center justify-center border-2 border-[#40916c]">
            <ArrowLeftRight className="w-5 h-5 stroke-[2.5]" />
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-gray-500 italic">
        Drag the slider handle sideways to compare environmental restoration progress.
      </p>
    </div>
  );
}
