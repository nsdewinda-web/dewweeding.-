/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Users2 } from 'lucide-react';

export default function InvitedGuests() {
  const customGuests = [
    { name: 'Keluarga Besar Bapak Jayadi', category: 'Keluarga Besar' },
    { name: 'Pemuda Forcom pc 1', category: 'Organisasi / Kolega' },
    { name: 'Rw acep', category: 'Kehormatan Kewilayahan' },
    { name: 'Rt assep', category: 'Kehormatan Kewilayahan' },
    { name: 'Saudara nita Puspita', relation: 'Adik Mempelai' },
    { name: 'Saudara bagas attallah', relation: 'Adik Mempelai' },
    { name: 'Pina mustika', relation: 'Sepupu Mempelai' },
    { name: 'Ratna kartika', relation: 'Sepupu Mempelai' },
  ];

  return (
    <section 
      id="invited-guests-section"
      className="relative py-20 px-6 bg-earth-dark text-earth-cream select-none overflow-hidden border-b border-earth-cream/10"
    >
      <div className="max-w-xl mx-auto">
        
        {/* Section Heading */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-earth-gold block mb-2">Our Honor</span>
          <h3 className="font-serif text-2xl md:text-3xl text-earth-beige font-semibold tracking-wide">
            Turut Mengundang
          </h3>
          <p className="text-xs font-light text-earth-beige/75 mt-3 max-w-sm mx-auto">
            Guna menambah kebahagiaan kami, segenap keluarga besar turut mengundang Bapak/Ibu sekalian:
          </p>
          <div className="h-[1px] w-16 bg-earth-gold mx-auto mt-4" />
        </motion.div>

        {/* Symmetry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 select-none">
          {customGuests.map((guest, idx) => (
            <motion.div
              key={idx}
              className="p-5 rounded-xl bg-earth-mocha/20 border border-earth-gold/15 flex items-center justify-between shadow-inner"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex flex-col items-start gap-1">
                {/* Legible clean sans-serif text */}
                <span className="font-sans text-sm font-semibold text-earth-beige tracking-wide">
                  {guest.name}
                </span>
                
                {/* Relationship Tagging */}
                <span className="text-[10px] tracking-wider uppercase font-mono text-earth-gold">
                  {guest.category || guest.relation}
                </span>
              </div>
              <Users2 className="w-4 h-4 text-earth-gold opacity-30" />
            </motion.div>
          ))}
        </div>

        {/* Vintage line accent */}
        <div className="text-center mt-12 opacity-20 pointer-events-none">
          <span className="font-serif text-xs italic">Kael &amp; Dewinda Invitation</span>
        </div>

      </div>
    </section>
  );
}
