import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X } from 'lucide-react';

export default function PromoVideo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        id="btn-promotion-video"
        onClick={() => setIsOpen(true)}
        className="absolute left-6 top-[28%] md:left-12 md:top-[28%] z-40 flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
      >
        {/* Outlined Play Circle */}
        <div className="relative w-11 h-11 flex items-center justify-center rounded-full border border-white/20 bg-black/40 group-hover:bg-[#FF5A00] group-hover:border-[#FF5A00] transition-all duration-500 shadow-lg group-hover:shadow-[#FF5A00]/30">
          <Play className="w-4.5 h-4.5 text-white fill-white translate-x-[1px] group-hover:scale-95 transition-all duration-500" />
          
          {/* Subtle outer scanning ring */}
          <span className="absolute -inset-[3px] rounded-full border border-[#FF5A00]/0 group-hover:border-[#FF5A00]/41 scale-90 group-hover:scale-100 transition-all duration-700 pointer-events-none" />
        </div>

        {/* Columnar Information Label */}
        <div className="flex flex-col font-sans select-none pointer-events-none">
          <span className="text-xs text-white/90 font-medium tracking-wide">Promotion</span>
          <span className="text-[11px] text-[#A0A0A0] group-hover:text-white transition-colors duration-300">video</span>
        </div>
      </button>

      {/* Modern Lightbox Video Overlay Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          >
            {/* Interactive Backdrop Dismiss */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setIsOpen(false)} />

            {/* Video container card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative w-full max-w-4xl aspect-video bg-[#050505] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10"
            >
              {/* Close Button */}
              <button
                id="btn-close-video"
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 bg-black/40 border border-white/10 hover:border-white/20 hover:bg-[#FF5A00] text-white rounded-full transition-all duration-300 z-20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Embedded video player (vibrant cinematic video related to premium basketball products) */}
              <iframe
                className="w-full h-full border-none"
                src="https://www.youtube.com/embed/PjG8YvK_7tA?autoplay=1&mute=1&controls=0&loop=1&playlist=PjG8YvK_7tA"
                title="Slam Dunk Premium Promo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              {/* Subtle top brand banner */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black to-transparent pointer-events-none flex justify-between items-end">
                <div>
                  <h4 className="font-display text-2xl tracking-wide text-white">THE ULTIMATE SHOT</h4>
                  <p className="font-sans text-[11px] text-[#A0A0A0]">OFFICIAL SIZE 29.5&apos;&apos; PREMIUM GRIP DESIGN</p>
                </div>
                <span className="font-sans text-xs text-[#FF5A00] font-black tracking-widest bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20">CAMPAIGN SL_01</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
