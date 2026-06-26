/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';

export default function Countdown() {
  const targetDate = new Date('2026-06-20T09:00:00').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isOver: false,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds, isOver: false });
    };

    // Calculate immediately
    calculateTimeLeft();
    
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const items = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <section 
      id="countdown-section"
      className="relative py-20 px-4 bg-earth-beige/95 text-center select-none overflow-hidden border-b border-earth-cream"
    >
      <div className="max-w-md mx-auto">
        {/* Header icon ornament */}
        <motion.div 
          className="mx-auto w-10 h-10 rounded-full border border-earth-latte/30 flex items-center justify-center bg-earth-cream text-earth-gold mb-4"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <Calendar className="w-5 h-5 text-earth-mocha" />
        </motion.div>

        <motion.p
          className="text-xs uppercase tracking-[0.25em] text-earth-mocha font-semibold"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Counting The Days
        </motion.p>
        
        <motion.h3 
          className="font-serif text-2xl md:text-3xl text-earth-dark mt-2 mb-8 font-semibold tracking-wide"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Menuju Hari Bahagia Kami
        </motion.h3>

        {/* Vintage Line-Art Border Frame Packaging */}
        <motion.div
          className="relative p-6 md:p-8 border-2 border-earth-gold/70 rounded-xl bg-earth-beige shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Inner vintage border line */}
          <div className="absolute inset-1 border border-earth-gold/40 rounded-lg pointer-events-none" />
          
          {/* Classic Victorian Corner Ornaments (Custom vector drawing in CSS) */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-earth-mocha rounded-tl" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-earth-mocha rounded-tr" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-earth-mocha rounded-bl" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-earth-mocha rounded-br" />

          {/* Golden Butterfly Corner accents */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 bg-earth-beige text-earth-gold flex gap-1 items-center">
            {/* Minimal wing ornament */}
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-earth-gold">
              <path d="M12 2C11.5 4 10 7 6 7C4 7 2 8 2 11C2 14 4 14 5 14C7 14 9 13 10.5 11" />
            </svg>
            <span className="font-serif text-xs font-semibold uppercase tracking-widest text-[#a88d55]">K &amp; D</span>
            <svg viewBox="0 0 24 24" className="w-4 h-4 scale-x-[-1] fill-earth-gold">
              <path d="M12 2C11.5 4 10 7 6 7C4 7 2 8 2 11C2 14 4 14 5 14C7 14 9 13 10.5 11" />
            </svg>
          </div>

          {/* Numbers Grid */}
          <div className="grid grid-cols-4 gap-2 md:gap-4 select-none relative z-10">
            {items.map((item, index) => (
              <div 
                key={item.label}
                className="flex flex-col items-center p-2 rounded-lg bg-earth-cream/40"
              >
                {/* Number in premium monospace */}
                <span className="font-mono text-3xl md:text-4xl font-bold text-earth-dark tracking-tight">
                  {item.value < 10 ? `0${item.value}` : item.value}
                </span>
                {/* Thin custom spacing golden line divider */}
                <div className="w-6 h-[2px] bg-earth-gold my-2" />
                <span className="text-[10px] md:text-xs tracking-wider uppercase font-sans text-earth-mocha font-semibold">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {timeLeft.isOver && (
            <div className="mt-4 text-sm text-earth-gold italic font-serif relative z-10">
              Hari Bahagia Telah Tiba! ✨
            </div>
          )}
        </motion.div>

        {/* Vintage corner lily design indicator */}
        <div className="mt-8 text-earth-mocha/20 flex justify-center items-center gap-1.5 pointer-events-none">
          <span className="h-[1px] w-12 bg-earth-latin/10" />
          {/* Black vintage butterfly ornament */}
          <svg width="20" height="20" viewBox="0 0 24 24" className="fill-earth-dark/40">
            <path d="M12 12c.5-1.5 2-4 6-4 2 0 4 1 4 4 0 3-2 3-3 3-2 0-4-1-5.5-3"/>
          </svg>
          <span className="h-[1px] w-12 bg-earth-latin/10" />
        </div>
      </div>
    </section>
  );
}
