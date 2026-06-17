import React from 'react';

interface BottomLeftPriceProps {
  price: string;
  specs: string;
  accentColor?: string;
}

export default function BottomLeftPrice({ price, specs, accentColor = '#FF5A00' }: BottomLeftPriceProps) {
  return (
    <div className="absolute left-6 bottom-6 md:left-12 md:bottom-12 z-40 flex flex-col text-left select-none">
      {/* Price with bright glowing dynamic accent */}
      <div 
        id="price-amount"
        className="font-sans text-[36px] sm:text-[44px] md:text-[52px] font-bold leading-none tracking-tight transition-all duration-500"
        style={{ 
          color: accentColor,
          filter: `drop-shadow(0px 4px 12px ${accentColor}44)` 
        }}
      >
        {price}
      </div>
      
      {/* Secondary uppercase specifications text */}
      <div 
        id="price-subtext"
        className="mt-2 font-sans text-[10px] md:text-[11px] font-bold tracking-widest text-[#FFFFFF] opacity-80"
      >
        {specs}
      </div>
      
      {/* Tiny localization detail at the bottom edge */}
      <span 
        id="price-locale"
        className="mt-8 font-sans text-[11px] font-bold text-[#6B6B6B] hover:text-white transition-colors duration-300 cursor-pointer self-start"
      >
        Ru
      </span>
    </div>
  );
}
