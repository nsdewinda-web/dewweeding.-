/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Heart, Camera, Coffee, Compass } from 'lucide-react';

export default function RundownTimeline() {
  const events = [
    {
      time: '09:00 AM',
      title: 'Akad Nikah',
      desc: 'Sesi ijab & qabul yang khidmat disaksikan oleh saksi dan keluarga terdekat.',
      icon: Heart,
    },
    {
      time: '11:00 AM',
      title: 'Jamuan Makan',
      desc: 'Sesi ramah tamah dan jamuan makan prasmanan bersama seluruh tamu undangan.',
      icon: Coffee,
    },
    {
      time: '02:00 PM',
      title: 'Sesi Bergambar',
      desc: 'Sesi dokumentasi foto bersama dan mengabadikan kenangan indah pernikahan.',
      icon: Camera,
    },
  ];

  return (
    <section 
      id="rundown-section"
      className="relative py-24 px-6 bg-earth-beige/95 select-none overflow-hidden border-b border-earth-cream"
    >
      
      {/* Visual Drape/Curtain (Set gorden/tirai melengkung cokelat tua) over the Title */}
      <div className="absolute top-0 left-0 right-0 h-28 bg-earth-dark rounded-b-[40%] flex justify-center items-end pb-8 shadow-inner overflow-hidden pointer-events-none z-10">
        <div className="absolute inset-x-0 bottom-0 h-1 bg-[radial-gradient(circle,_var(--color-earth-gold)_2px,_transparent_3px)] bg-[length:12px_10px]" />
        
        {/* Curved elegant gold line highlighting curtain fold */}
        <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full text-earth-gold opacity-30 h-24">
          <path fill="none" stroke="currentColor" strokeWidth="4" d="M0,192 C288,224 576,224 864,192 C1152,160 1344,160 1440,160"></path>
        </svg>
      </div>

      <div className="max-w-md mx-auto pt-16 relative z-10">
        
        {/* Highlighted Rundown Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="font-serif text-3xl font-bold text-earth-dark tracking-wide">
            Aturcara Majlis
          </h3>
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-earth-gold block mt-2">
            Rundown &amp; Timeline
          </span>
          <div className="h-[2px] w-12 bg-earth-gold mx-auto mt-4" />
        </motion.div>

        {/* Timeline representation */}
        <div className="relative border-l border-dashed border-earth-latte/60 pl-8 ml-4 flex flex-col gap-12">
          
          {events.map((ev, index) => {
            const IconComponent = ev.icon;
            
            return (
              <motion.div 
                key={index}
                className="relative flex flex-col items-start"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                {/* Timeline interactive circle node containing icon */}
                <span className="absolute -left-[50px] top-1.5 w-9 h-9 rounded-full bg-earth-dark text-earth-gold border-2 border-earth-gold flex items-center justify-center shadow-md">
                  <IconComponent className="w-4 h-4 text-earth-gold" />
                </span>

                {/* Event Time badge */}
                <div className="inline-block px-3 py-1 bg-earth-gold-light text-earth-mocha rounded-full border border-earth-gold/30 text-xs font-mono font-bold uppercase tracking-wider mb-2">
                  {ev.time}
                </div>

                <h4 className="font-serif text-lg font-bold text-earth-dark tracking-wide">
                  {ev.title}
                </h4>
                
                <p className="text-xs font-light text-earth-mocha/90 mt-1 leading-relaxed">
                  {ev.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Closing decorative line art */}
        <div className="mt-16 flex justify-center text-earth-latte opacity-40">
          <Compass className="w-6 h-6 animate-pulse" />
        </div>

      </div>
    </section>
  );
}
