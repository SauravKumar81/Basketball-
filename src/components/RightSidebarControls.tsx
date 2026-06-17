import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface RightSidebarControlsProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  accentColor?: string;
}

export default function RightSidebarControls({
  currentSlide,
  totalSlides,
  onNext,
  onPrev,
  accentColor = '#FF5A00',
}: RightSidebarControlsProps) {
  // Pad index display (e.g., 1 -> "01")
  const formatIndex = (idx: number) => String(idx).padStart(2, '0');

  return (
    <>
      {/* 1. Vertical Progress Indicator (Middle Right Edge) */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-6 select-none">
        {/* Compact active dot indicator */}
        <div className="w-4.5 h-4.5 rounded-full bg-[#6B6B6B]/40 flex items-center justify-center relative">
          <div className="w-2.5 h-2.5 rounded-full bg-[#6B6B6B] transition-all duration-300 hover:scale-125" />
          <motion.div 
            className="absolute -inset-[3px] rounded-full border pointer-events-none transition-colors duration-500"
            style={{ borderColor: `${accentColor}66` }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0.1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Rotated Vertical Digit Track */}
        <div 
          className="font-mono text-xs font-black tracking-widest text-[#6B6B6B] flex items-center gap-1.5 uppercase mix-blend-difference"
          style={{ transform: 'rotate(90deg)', transformOrigin: 'center' }}
        >
          <span className="transition-colors duration-500" style={{ color: accentColor }}>{formatIndex(currentSlide)}</span>
          <span className="opacity-40">/</span>
          <span>{formatIndex(totalSlides)}</span>
        </div>
      </div>

      {/* 2. Round Navigation Buttons (Bottom Right Area) */}
      <div className="absolute right-6 bottom-6 md:right-12 md:bottom-12 z-40 flex items-center gap-4">
        {/* PREV BUTTON */}
        <button
          id="btn-prev-slide"
          onClick={onPrev}
          className="w-11 h-11 rounded-full border border-white/10 bg-black/30 text-white flex items-center justify-center transition-all duration-300 group cursor-pointer focus:outline-none"
          style={{
            ['--hover-color' as any]: accentColor,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = `${accentColor}aa`;
            e.currentTarget.style.backgroundColor = `${accentColor}11`;
            e.currentTarget.style.boxShadow = `0 0 15px ${accentColor}33`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.3)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <ChevronLeft className="w-5 h-5 text-[#A0A0A0] group-hover:text-white transition-colors duration-300" strokeWidth={1.8} />
        </button>

        {/* NEXT BUTTON */}
        <button
          id="btn-next-slide"
          onClick={onNext}
          className="w-11 h-11 rounded-full border border-white/10 bg-black/30 text-white flex items-center justify-center transition-all duration-300 group cursor-pointer focus:outline-none"
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = `${accentColor}aa`;
            e.currentTarget.style.backgroundColor = `${accentColor}11`;
            e.currentTarget.style.boxShadow = `0 0 15px ${accentColor}33`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.3)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <ChevronRight className="w-5 h-5 text-[#A0A0A0] group-hover:text-white transition-colors duration-300" strokeWidth={1.8} />
        </button>
      </div>
    </>
  );
}
