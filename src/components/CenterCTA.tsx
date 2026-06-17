import React from 'react';
import { motion } from 'motion/react';

interface CenterCTAProps {
  onAddToCart: () => void;
  isHovered: boolean;
  setIsHovered: (val: boolean) => void;
  accentColor?: string;
}

export default function CenterCTA({ onAddToCart, isHovered, setIsHovered, accentColor = '#FF5A00' }: CenterCTAProps) {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:bottom-12 z-30 flex items-center justify-center">
      <motion.button
        id="btn-add-to-cart"
        onClick={onAddToCart}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative px-12 py-4 text-white font-sans text-xs md:text-sm font-black tracking-widest rounded-lg cursor-pointer flex items-center justify-center overflow-hidden transition-all duration-300 outline-none"
        style={{
          backgroundColor: accentColor,
          boxShadow: `0 15px 40px ${accentColor}55`,
        }}
        whileHover={{ 
          scale: 1.05,
          filter: 'brightness(1.1)',
        }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Dynamic scanning light inside the button */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite] pointer-events-none" />
        
        {/* Glowing background halo */}
        <motion.div
          className="absolute inset-0 blur-xl opacity-0 rounded-lg pointer-events-none"
          style={{ backgroundColor: `${accentColor}44` }}
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Action text */}
        <span className="relative z-10">ADD TO CART</span>
      </motion.button>
    </div>
  );
}
