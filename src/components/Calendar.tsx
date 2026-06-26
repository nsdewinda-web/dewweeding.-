/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function Calendar() {
  const daysOfWeek = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  
  // June 2026 starts on a Monday (June 1 is Monday)
  // If the week starts on Sunday (Min), we need a blank space of 1 cell
  const blanks = 1;
  const daysInMonth = 30;

  const calendarCells = [];
  // Add blank cells
  for (let i = 0; i < blanks; i++) {
    calendarCells.push({ date: null, isWeddingDay: false });
  }
  // Add June dates
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push({
      date: d,
      isWeddingDay: d === 20,
    });
  }

  // Visual row wrapping blocks
  return (
    <section 
      id="calendar-section"
      className="relative py-20 px-6 bg-earth-beige select-none overflow-hidden pattern-lace border-b border-earth-cream"
    >
      <div className="max-w-md mx-auto">
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-earth-mocha font-semibold">Save The Date</span>
          <h3 className="font-serif text-2xl md:text-3xl text-earth-dark font-semibold mt-1 tracking-wide">Kalender Acara</h3>
          <div className="h-[2px] w-12 bg-earth-gold mx-auto mt-3" />
        </motion.div>

        {/* Calendar Card Panel */}
        <motion.div 
          className="relative bg-earth-beige p-6 md:p-8 rounded-2xl border border-earth-cream shadow-xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Calendar top month details */}
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-earth-cream">
            <span className="font-serif text-lg font-bold text-earth-dark uppercase tracking-widest">Juni 2026</span>
            <div className="flex gap-1 items-center">
              <Heart className="w-4 h-4 text-earth-gold fill-earth-gold" />
              <span className="font-mono text-[10px] tracking-wider text-earth-mocha uppercase font-semibold">Wedding Day</span>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-y-3 gap-x-2 text-center">
            {/* Days of week titles */}
            {daysOfWeek.map((day) => (
              <div 
                key={day} 
                className={`text-[10px] uppercase font-bold tracking-widest pb-2 ${
                  day === 'Min' ? 'text-red-500 font-bold' : 'text-earth-mocha'
                }`}
              >
                {day}
              </div>
            ))}

            {/* Date cells */}
            {calendarCells.map((cell, idx) => {
              const isEmpty = cell.date === null;
              
              return (
                <div 
                  key={idx}
                  className="relative flex items-center justify-center p-1.5 min-h-[36px]"
                >
                  {cell.isWeddingDay ? (
                    /* Pulsating Rounded Heart Penanda Hari H */
                    <motion.div 
                      className="absolute inset-0.5 rounded-full bg-earth-dark border-2 border-earth-gold flex items-center justify-center shadow-lg"
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                    >
                      <span className="font-mono text-xs font-extrabold text-earth-gold relative z-10">20</span>
                      {/* Butterfly corner indicator or little heart */}
                      <Heart className="absolute -top-1 -right-1 w-2.5 h-2.5 text-earth-gold fill-earth-gold" />
                    </motion.div>
                  ) : (
                    /* Standard cells */
                    !isEmpty && (
                      <span className={`font-mono text-sm font-medium ${
                        cell.date === 20 ? 'text-earth-gold font-bold' : 'text-earth-dark/90'
                      }`}>
                        {cell.date}
                      </span>
                    )
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom text explanation */}
          <div className="mt-6 pt-4 border-t border-earth-cream text-center text-xs text-earth-mocha italic">
            &ldquo;Satu janji suci terpatri dalam harmoni menyatukan langkah kami di tanggal dua puluh.&rdquo;
          </div>
        </motion.div>
      </div>
    </section>
  );
}
