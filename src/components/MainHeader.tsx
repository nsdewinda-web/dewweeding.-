/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Maximize2, Minimize2 } from 'lucide-react';

export default function MainHeader() {
  return (
    <section 
      id="main-header"
      className="relative min-h-screen bg-earth-beige flex flex-col justify-between items-center py-20 px-6 text-center select-none overflow-hidden pattern-lace border-b border-earth-cream"
    >
      {/* Decorative floral side rails - white flowers & dark lilies and butterfly */}
      <div className="absolute top-2 w-full flex justify-between px-6 pointer-events-none opacity-40">
        {/* Butterfly wing left */}
        <div className="w-8 h-8 text-earth-dark flex">
          <svg viewBox="0 0 100 100" className="w-full h-full butterfly-wing">
            <path fill="currentColor" d="M50 50 C20 20 0 30 0 55 C0 80 20 80 50 60 C80 80 100 80 100 55 C100 30 80 20 50 50 Z" />
          </svg>
        </div>
        {/* Ornamen White Floral right */}
        <div className="text-earth-dark text-xs font-serif font-medium">✨ K &amp; D ✨</div>
      </div>

      <div className="my-auto z-10 flex flex-col items-center">
        {/* Intro */}
        <motion.p 
          className="text-xs uppercase tracking-[0.3em] text-earth-mocha/90 font-medium mb-3"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Walimatul &apos;Ursy
        </motion.p>
        
        {/* Dynamic script overlay */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="font-cursive text-5xl md:text-6xl text-earth-gold mb-4 leading-tight drop-shadow-sm">
            The Wedding of
          </h2>
        </motion.div>

        {/* Large Styled Groom/Bride Serif Text */}
        <motion.div
          className="flex flex-col items-center gap-1 md:gap-3"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-earth-dark uppercase tracking-wider">
            KAELANI &amp; DEWINDA
          </h1>
          <div className="h-[1px] w-28 bg-earth-latte" />
        </motion.div>

        <motion.p
          className="mt-6 text-sm text-earth-mocha italic tracking-wide max-w-xs md:max-w-md"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          &ldquo;Dua hati, satu janji, mengikat cinta sejati di bawah rida Illahi.&rdquo;
        </motion.p>

        {/* Dynamic Date Ornament with Hanging 3D Tassel Ribbon */}
        <motion.div 
          className="relative mt-12 mb-20 group"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 80 }}
        >
          {/* Main Dark Brown Dating Circle */}
          <div className="relative w-36 h-36 rounded-full bg-earth-dark border-4 border-earth-gold flex flex-col justify-center items-center shadow-xl z-20 transition-all duration-300 group-hover:shadow-2xl">
            {/* Elegant patterns inside circle */}
            <div className="absolute inset-1.5 rounded-full border border-dashed border-earth-gold-light/40" />
            <span className="font-serif text-xs uppercase tracking-[0.2em] text-earth-beige/80">SABTU</span>
            <span className="font-serif text-3xl font-extrabold text-earth-gold tracking-tight my-0.5">20</span>
            <span className="font-serif text-xs uppercase tracking-[0.1em] text-earth-beige/90">JUNI 2026</span>
          </div>

          {/* Absolute Hanging Tassel (Tali Rumbai) with High Z-index! */}
          {/* It starts from behind the circle, trails down 120px below the circle, passing the boundary */}
          <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-4 flex flex-col items-center pointer-events-none z-30">
            {/* Hanging Thread Line */}
            <div className="w-[3px] h-20 bg-gradient-to-b from-earth-gold via-earth-latte to-earth-gold shadow-md" />
            
            {/* Ornamental Bead/Sealing Point */}
            <div className="w-3 h-3 rounded-full bg-earth-gold border border-earth-dark shadow" />
            
            {/* Elegant Tassel Bush (Golden strings bundle) */}
            <div className="w-6 h-12 flex flex-col items-center relative -mt-0.5">
              {/* Tassel Header Wrap */}
              <div className="w-4 h-2 rounded-sm bg-earth-dark border border-earth-gold" />
              {/* Tassel Threads lines */}
              <div className="flex justify-between w-5 h-full opacity-95">
                <div className="w-[1.5px] bg-gradient-to-b from-earth-gold via-earth-latte to-earth-gold h-full rounded" />
                <div className="w-[1.5px] bg-gradient-to-b from-earth-gold via-earth-latte to-earth-gold h-full rounded" />
                <div className="w-[1.5px] bg-gradient-to-b from-earth-gold via-earth-latte to-earth-gold h-full rounded" />
                <div className="w-[1.5px] bg-gradient-to-b from-earth-gold via-earth-latte to-earth-gold h-full rounded" />
                <div className="w-[1.5px] bg-gradient-to-b from-earth-gold via-earth-latte to-earth-gold h-full rounded" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 flex flex-col items-center gap-1 opacity-60 z-10">
        <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-earth-mocha">Scroll to explore</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-earth-latte to-transparent" />
      </div>
    </section>
  );
}
