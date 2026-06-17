import React from 'react';
import { User, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onCartClick?: () => void;
  cartCount: number;
  accentColor?: string;
}

export default function Navbar({ activeTab, setActiveTab, onCartClick, cartCount, accentColor = '#FF5A00' }: NavbarProps) {
  const menuItems = ['Products', 'Performance', 'Aerodynamics', 'Specs', 'Defy'];

  return (
    <header className="w-full flex items-center justify-between px-6 py-5 md:px-10 md:py-6 relative z-50">
      {/* Left: Minimal Monochrome SLAM DUNK Logo */}
      <div className="flex items-center gap-3 group cursor-pointer select-none">
        {/* Logo Icon of circle with horizontal line */}
        <div className="relative w-9 h-9 flex items-center justify-center text-white">
          <svg viewBox="0 0 40 40" className="w-full h-full text-white transition-transform duration-500 group-hover:rotate-180">
            <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="3.5" fill="none" />
            <line x1="8" y1="20" x2="32" y2="20" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        </div>
        
        {/* Stacked Wordmark */}
        <div className="font-display leading-[0.8] text-[20px] tracking-tight text-white flex flex-col font-black">
          <span>SLAM</span>
          <span className="text-[#A0A0A0] transition-colors duration-300 group-hover:text-white">DUNK</span>
        </div>
      </div>

      {/* Center Navigation Menu */}
      <nav className="hidden md:flex items-center gap-10">
        {menuItems.map((item) => {
          const isActive = activeTab === item;
          return (
            <button
              key={item}
              id={`nav-item-${item.toLowerCase()}`}
              onClick={() => setActiveTab(item)}
              className={`relative font-sans text-sm font-medium tracking-wide transition-all duration-300 select-none cursor-pointer ${
                isActive ? '' : 'text-[#6B6B6B] hover:text-[#FFFFFF]'
              }`}
              style={{ color: isActive ? accentColor : undefined }}
            >
              {item}
              {/* Underline indicators */}
              {isActive && (
                <motion.span
                  layoutId="activeUnderline"
                  className="absolute -bottom-1.5 left-0 right-0 h-[2.5px] rounded-full transition-colors duration-500"
                  style={{ backgroundColor: accentColor }}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Right Side Controls */}
      <div className="flex items-center gap-6 text-[#A0A0A0]">
        <button
          id="btn-user-profile"
          className="p-1 cursor-pointer hover:text-white transition-colors duration-300 relative group"
        >
          <User className="w-5 h-5" strokeWidth={1.8} />
          <span 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300" 
            style={{ backgroundColor: accentColor }}
          />
        </button>

        <button
          id="btn-shopping-cart"
          onClick={onCartClick}
          className="p-1 cursor-pointer hover:text-white transition-colors duration-300 relative group flex items-center justify-center animate-duration-500"
        >
          <ShoppingBag className="w-5 h-5" strokeWidth={1.8} />
          {cartCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 rounded-full text-black font-sans font-bold text-[9px] flex items-center justify-center border border-black transition-colors duration-500"
              style={{ backgroundColor: accentColor }}
            >
              {cartCount}
            </motion.span>
          )}
        </button>
      </div>
    </header>
  );
}
