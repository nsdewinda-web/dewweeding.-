/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Phone, MessageSquare, ArrowUpCircle } from 'lucide-react';

export default function ContactFooter() {
  const groomContacts = [
    { name: 'Hj. Hasan', label: 'Ayah Kael', phone: '+6281234567890' },
    { name: 'Ibu Siti Aminah', label: 'Ibu Kael', phone: '+6281345678901' },
  ];

  const brideContacts = [
    { name: 'Bpk. Sarif', label: 'Ayah Dewinda', phone: '+6281456789012' },
    { name: 'Ibu Nurhayati', label: 'Ibu Dewinda', phone: '+6281567890123' },
  ];

  const scrollToTop = () => {
    // Search for splash-screen or main wrapper and scroll smoothly
    const coverElement = document.getElementById('splash-screen');
    if (coverElement) {
      coverElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderContactColumn = (title: string, subtitle: string, list: typeof groomContacts) => {
    return (
      <div className="flex-1 flex flex-col items-center">
        <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-earth-gold block mb-1">
          {subtitle}
        </span>
        <h4 className="font-serif text-lg font-bold text-earth-beige tracking-wide mb-6">
          {title}
        </h4>
        
        <div className="space-y-4 w-full select-none">
          {list.map((contact, idx) => {
            const waLink = `https://wa.me/${contact.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
              `Halo ${contact.name}, saya ingin bertanya mengenai undangan pernikahan Kael & Dewinda.`
            )}`;
            
            return (
              <div 
                key={idx}
                className="p-4 bg-earth-mocha/20 border border-earth-gold/15 rounded-xl text-center self-stretch flex flex-col items-center shadow-lg"
              >
                <span className="font-sans text-xs font-bold text-earth-beige">{contact.name}</span>
                <span className="text-[9px] uppercase tracking-wider text-earth-gold-light mt-0.5">{contact.label}</span>
                
                {/* Horizontal Action buttons */}
                <div className="flex gap-2.5 mt-3 w-full">
                  {/* Native Call Dialer button */}
                  <a
                    href={`tel:${contact.phone}`}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-earth-dark text-earth-beige py-2.5 px-3 rounded-lg hover:bg-earth-dark/90 border border-earth-gold/30 text-[10px] font-bold uppercase tracking-wider transition-all duration-300"
                  >
                    <Phone className="w-3.5 h-3.5 text-earth-gold" />
                    <span>Call</span>
                  </a>

                  {/* Active direct WhatsApp router */}
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-700 text-white py-2.5 px-3 rounded-lg hover:bg-emerald-600 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 shadow-sm"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-100 fill-emerald-100" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <footer 
      id="footer-section"
      className="relative py-24 px-6 bg-earth-dark text-earth-cream select-none overflow-hidden"
    >
      <div className="max-w-xl mx-auto flex flex-col items-center">
        
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-earth-gold block mb-2">Hubungi Kami</span>
          <h3 className="font-serif text-2xl md:text-3xl text-earth-beige font-semibold tracking-wide">Direktori Kontak</h3>
          <div className="h-[1px] w-12 bg-earth-gold mx-auto mt-4" />
        </motion.div>

        {/* Dual columns representing Groom and Bride sides */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full mb-16">
          {renderContactColumn('Pihak Keluarga Pria', 'Groom Representative', groomContacts)}
          {renderContactColumn('Pihak Keluarga Wanita', 'Bride Representative', brideContacts)}
        </div>

        {/* Closing words */}
        <motion.div 
          className="text-center mb-16 py-8 border-t border-b border-earth-gold/10 w-full"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-light tracking-wide text-earth-beige/85 max-w-sm mx-auto leading-relaxed">
            Merupakan suatu kehormatan dan kebahagiaan yang tak ternilai bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.
          </p>
          <p className="font-cursive text-3xl text-earth-gold mt-6 leading-none">Kael &amp; Dewinda</p>
        </motion.div>

        {/* Scroll back up mechanism */}
        <motion.button
          onClick={scrollToTop}
          className="flex flex-col items-center gap-1.5 text-earth-gold/90 hover:text-earth-gold-light tracking-widest text-[9px] uppercase font-bold transition-all duration-300 cursor-pointer active:scale-95 group"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <ArrowUpCircle className="w-8 h-8 text-earth-gold group-hover:animate-bounce" />
          <span>Kembali Ke Atas</span>
        </motion.button>

        {/* Small attribution credit footer - simple and classy - no logs or telemetry! */}
        <div className="mt-16 text-[9px] tracking-widest text-earth-beige/40">
          THE DIARY OF SHINING MEMORIES &copy; 2026
        </div>

      </div>
    </footer>
  );
}
