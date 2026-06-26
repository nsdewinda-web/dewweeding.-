/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, ArrowDown, Maximize2, Minimize2 } from 'lucide-react';

interface SplashCoverProps {
  onOpen: () => void;
  isOpen: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export default function SplashCover({ onOpen, isOpen, isFullscreen, onToggleFullscreen }: SplashCoverProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleEnvelopeClick = () => {
    if (isOpen || isOpening) return;
    setIsOpening(true);
    
    // Simulate envelope fold animation sequence, then trigger parents onOpen (which plays music and scrolls)
    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  return (
    <div 
      id="splash-screen"
      className="relative min-h-screen bg-earth-beige flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden"
    >
      {/* Decorative Top Left Branch & Butterflies */}
      <div className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 border-t-4 border-l-4 border-earth-dark/10 rounded-tl-3xl m-4 pointer-events-none">
        <div className="absolute top-4 left-4 text-earth-mocha/20">
          <svg width="40" height="40" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50,52 C45,35 25,25 15,35 C5,45 15,65 50,85 C85,65 95,45 85,35 C75,25 55,35 50,52 Z" />
          </svg>
        </div>
        {/* Decorative vintage flower ornament */}
        <div className="absolute top-2 left-10 text-earth-latte text-xs font-serif italic text-left opacity-60">
          Dark Lily &<br />White Floral
        </div>
      </div>
      
      {/* Decorative Bottom Right Floral */}
      <div className="absolute bottom-0 right-0 w-32 h-32 md:w-48 md:h-48 border-b-4 border-r-4 border-earth-dark/10 rounded-br-3xl m-4 pointer-events-none">
        <div className="absolute bottom-4 right-4 text-earth-mocha/20 flex gap-2">
          {/* Black butterfly silhouette */}
          <svg width="30" height="30" viewBox="0 0 24 24" className="fill-earth-dark opacity-60">
            <path d="M12,2C11.5,4 10,7 6,7C4,7 2,8 2,11C2,14 4,14 5,14C7,14 9,13 10.5,11C11.5,10 12,11 12,12C12,13 11.5,14 10.5,13C9,11 7,10 5,10C4,10 2,10.5 2,13.5C2,16.5 4,17.5 6,17.5C10,17.5 11.5,20.5 12,22.5C12.5,20.5 14,17.5 18,17.5C20,17.5 22,16.5 22,13.5C22,10.5 20,10 19,10C17,10 15,11 13.5,13C12.5,14 12,13 12,12C12,11 12.5,10 13.5,11C15,13 17,14 19,14C20,14 22,14 22,11C22,8 20,7 18,7C14,7 12.5,4 12,2Z"/>
          </svg>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-8 z-10"
      >
        <span className="text-sm font-sans uppercase tracking-[0.4em] text-earth-mocha font-medium block mb-2">
          You&apos;re INVITED
        </span>
        <h1 className="font-serif text-3xl md:text-4xl text-earth-dark font-medium tracking-wide">
          Kael &amp; Dewinda
        </h1>
        <div className="h-[2px] w-16 bg-earth-gold mx-auto mt-4 mb-2" />
        <p className="text-xs text-earth-latte italic font-serif">
          The Wedding Celebration of Two Hearts
        </p>
      </motion.div>

      {/* Interactive 3D Envelope */}
      <div 
        onClick={handleEnvelopeClick}
        className={`relative w-72 h-52 md:w-80 md:h-56 select-none shadow-2xl cursor-pointer transition-all duration-500 z-10 ${
          isOpen ? 'scale-95 opacity-80' : 'hover:scale-[1.03] active:scale-95'
        }`}
      >
        {/* Silver Wax Seal Ribbon (Layered behind) */}
        {!isOpen && (
          <div className="absolute top-0 bottom-0 left-1/2 -ml-[2px] w-[4px] bg-earth-latte/40 z-10 pointer-events-none" />
        )}
        
        {/* Envelope back body */}
        <div className="absolute inset-0 bg-earth-mocha rounded-lg overflow-hidden border-b-2 border-earth-dark/40">
          {/* Inner liner (Lace pattern white card) */}
          <motion.div 
            animate={{ 
              y: isOpening || isOpen ? '-55%' : '0%',
              scale: isOpening || isOpen ? 1.05 : 1
            }}
            transition={{ type: 'spring', damping: 20 }}
            className="absolute top-4 left-4 right-4 h-40 bg-earth-beige rounded shadow-inner z-0 flex flex-col justify-center items-center px-4 border border-earth-cream overflow-hidden"
          >
            {/* Lace border effect inside */}
            <div className="absolute inset-1 border border-dashed border-earth-latte/30 rounded" />
            <div className="absolute top-0 left-0 right-0 h-[6px] bg-[radial-gradient(circle,_transparent_3px,_white_3px)] bg-[length:10px_10px]" />
            <span className="font-cursive text-2xl text-earth-dark">The Wedding</span>
            <span className="font-mono text-[9px] tracking-widest text-earth-mocha uppercase mt-1">20 . 06 . 2026</span>
          </motion.div>

          {/* Left triangular flap mockup inside */}
          <div className="absolute left-0 bottom-0 w-0 h-0 border-l-[140px] border-l-earth-mocha border-t-[100px] border-t-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 bottom-0 w-0 h-0 border-r-[140px] border-r-earth-mocha border-t-[100px] border-t-transparent z-10 pointer-events-none" />
          
          {/* Bottom flap triangle mock */}
          <div className="absolute left-0 right-0 bottom-0 h-28 bg-gradient-to-t from-earth-dark/90 to-earth-mocha rounded-b-lg clip-path-bottom z-10 pointer-events-none" style={{
            clipPath: 'polygon(0 100%, 100% 100%, 50% 0)'
          }} />
        </div>

        {/* Top Fold Envelope Flap (Cokelat tua triangle) */}
        <motion.div 
          animate={{ 
            rotateX: isOpening || isOpen ? 180 : 0,
            zIndex: isOpening || isOpen ? 1 : 20
          }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top center', perspective: '1000px' }}
          className="absolute left-[2px] right-[2px] top-0 h-28 bg-earth-dark rounded-t-lg origin-top z-20 shadow-md"
        >
          {/* Triangle slope */}
          <div 
            className="w-full h-full bg-earth-dark/95"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)'
            }}
          />
        </motion.div>

        {/* Silver Wax Seal & Lace Layer */}
        {!isOpen && (
          <motion.div 
            animate={{ 
              scale: isOpening ? 0 : 1,
              opacity: isOpening ? 0 : 1,
              y: isOpening ? -40 : 0
            }}
            transition={{ duration: 0.4 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[20%] w-14 h-14 bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400 rounded-full flex items-center justify-center shadow-lg border-2 border-slate-100 z-30"
          >
            {/* Pattern inside Wax Seal */}
            <div className="w-10 h-10 rounded-full border border-dashed border-slate-300 flex items-center justify-center bg-slate-200 shadow-inner">
              <span className="font-serif text-slate-500 font-bold text-xs tracking-wider">K &amp; D</span>
            </div>
            {/* Wax seal realistic drips */}
            <div className="absolute -bottom-2 left-4 w-4 h-4 bg-slate-300 rounded-full z-[-1] opacity-90 shadow" />
            <div className="absolute -right-[2px] top-4 w-3 h-3 bg-slate-400 rounded-full z-[-1] opacity-90 shadow" />
          </motion.div>
        )}
      </div>

      {/* Small Floating Fullscreen Button near Envelope */}
      {!isOpen && (
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFullscreen();
          }}
          className="mt-6 z-20 flex items-center gap-1.5 bg-earth-dark/95 text-earth-beige px-3.5 py-2 rounded-full hover:bg-earth-dark text-[10px] font-semibold uppercase tracking-wider border border-earth-gold/50 shadow-md transition-all duration-300 active:scale-95"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="w-3 h-3 text-earth-gold" />
              <span>Layar Normal</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3 h-3 text-earth-gold" />
              <span>Layar Penuh</span>
            </>
          )}
        </motion.button>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-8 z-10 flex flex-col items-center gap-1"
      >
        <span className="text-xs font-sans tracking-[0.2em] text-earth-mocha/80 animate-pulse">
          Click the envelope to open...
        </span>
        <ArrowDown className="w-4 h-4 text-earth-latte animate-bounce mt-2" />
      </motion.div>

      {/* Decorative Ornaments inside cover page */}
      <div className="absolute left-8 bottom-32 opacity-20 pointer-events-none">
        <svg width="48" height="48" viewBox="0 0 24 24" className="stroke-earth-dark fill-none stroke-[0.5]">
          <path d="M12 2L2 22h20L12 2z"/>
        </svg>
      </div>

      <div className="absolute right-8 top-32 opacity-20 pointer-events-none">
        <svg width="48" height="48" viewBox="0 0 24 24" className="stroke-earth-dark fill-none stroke-[0.5]">
          <circle cx="12" cy="12" r="10" />
        </svg>
      </div>
    </div>
  );
}
