/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function WeddingGroomBride() {
  return (
    <section 
      id="groom-bride-section"
      className="relative py-24 px-6 bg-earth-dark text-earth-cream select-none overflow-hidden"
    >
      {/* Decorative vector overlays - White orchids/lilies in light blending, plus Butterfly */}
      <div className="absolute top-0 right-0 w-32 h-32 text-earth-gold/10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path fill="currentColor" d="M100 0 C70 30 50 60 40 100 C60 100 80 80 100 60 Z"/>
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-32 h-32 text-earth-gold/10 pointer-events-none rotate-180">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path fill="currentColor" d="M100 0 C70 30 50 60 40 100 C60 100 80 80 100 60 Z"/>
        </svg>
      </div>

      <div className="max-w-xl mx-auto text-center relative z-10">
        
        {/* Quranic Verse - QS Ar-Rum: 21 (Italic, Elegant, Thin, Aesthetic) */}
        <motion.div 
          className="mb-14 p-6 md:p-8 rounded-2xl bg-earth-mocha/30 border border-earth-gold/20 backdrop-blur-sm shadow-inner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Ornamental Leaf Emblem at Top of Quote */}
          <div className="flex justify-center mb-4 text-earth-gold opacity-80">
            <svg width="24" height="24" viewBox="0 0 24 24" className="fill-currentColor">
              <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z" className="opacity-40" />
              <path d="M12 2C6.5 2 2 6.5 2 12c0 4.4 2.9 8.2 7 9.5-.1-.4-.1-.8-.1-1.3 0-3 2.1-5.6 5-6.2.1-1.1-.1-2.4-.8-3.4-.6-.9-1.6-1.5-2.7-1.7V7.1C12.1 7.4 13.5 8.3 14.2 9.5c.7 1.1 1 2.3 1 3.5 1.5-.4 2.8-.2 3.5.6.5.6.6 1.3.4 2 .4-.1.8-.1 1.3-.1 5.5 0 10 4.5 10 10s-4.5 10-10 10" className="opacity-20" />
            </svg>
          </div>
          <p className="font-sans text-xs md:text-sm font-light leading-relaxed italic text-earth-beige/95 tracking-wide">
            &ldquo;Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.&rdquo;
          </p>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-earth-gold to-transparent mx-auto my-4" />
          <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-earth-gold">
            QS. Ar-Rum: 21
          </span>
        </motion.div>

        {/* Greetings */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-earth-gold-light/80 block mb-2">Greeting Words</span>
          <h4 className="font-serif text-lg md:text-xl font-medium text-earth-beige tracking-wide leading-relaxed">
            Assalamualaikum wbt &amp; Salam Sejahtera
          </h4>
          <p className="text-xs font-light text-earth-beige/80 max-w-sm mx-auto mt-4 leading-relaxed">
            Dengan memohon rahmat dan rida Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri hari pernikahan sakral putra-putri kami:
          </p>
        </motion.div>

        {/* Mempelai Profiles Container */}
        <div className="flex flex-col items-center gap-6 mt-6">
          
          {/* GROOM DETAILS CARD */}
          <motion.div 
            className="w-full p-6 md:p-8 rounded-2xl bg-earth-mocha/20 border border-earth-cream/10 flex flex-col items-center inline-block"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Minimal Portrait Avatar Frame */}
            <div className="w-16 h-16 rounded-full border-2 border-earth-gold bg-earth-dark/40 flex items-center justify-center p-3 mb-4 shadow">
              <span className="font-serif text-earth-gold font-bold text-2xl">K</span>
            </div>
            
            <h3 className="font-serif text-2xl font-bold text-earth-beige tracking-wide">
              Kaelani Wijaya Putra
            </h3>
            
            {/* Short name call letter */}
            <span className="font-cursive text-xl text-earth-gold mt-1 mb-3">
              (Kael)
            </span>
            
            <div className="h-[1px] w-12 bg-earth-gold/40 my-2" />
            
            <p className="text-xs font-light text-earth-beige/80 leading-relaxed max-w-xs">
              Putra tunggal dari
            </p>
            <p className="text-sm font-semibold text-earth-gold-light mt-1 uppercase tracking-wide">
              Hj. Hasan Wijaya Putra
            </p>
            <p className="text-xs font-light text-earth-beige/80">
              &amp; Bapak / Ibu Siti Aminah
            </p>
          </motion.div>

          {/* Golden Amperestand Connector */}
          <motion.div 
            className="my-3 flex items-center justify-center select-none"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', delay: 0.1 }}
          >
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-earth-gold" />
            <span className="font-cursive text-5xl text-earth-gold mx-6 drop-shadow-md">&amp;</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-earth-gold" />
          </motion.div>

          {/* BRIDE DETAILS CARD */}
          <motion.div 
            className="w-full p-6 md:p-8 rounded-2xl bg-earth-mocha/20 border border-earth-cream/10 flex flex-col items-center inline-block"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Minimal Portrait Avatar Frame */}
            <div className="w-16 h-16 rounded-full border-2 border-earth-gold bg-earth-dark/40 flex items-center justify-center p-3 mb-4 shadow">
              <span className="font-serif text-earth-gold font-bold text-2xl">D</span>
            </div>
            
            <h3 className="font-serif text-2xl font-bold text-earth-beige tracking-wide">
              Dewinda Nurdiana Sarif
            </h3>
            
            {/* Short name call letter */}
            <span className="font-cursive text-xl text-earth-gold mt-1 mb-3">
              (Dewinda)
            </span>
            
            <div className="h-[1px] w-12 bg-earth-gold/40 my-2" />
            
            <p className="text-xs font-light text-earth-beige/80 leading-relaxed max-w-xs">
              Putri pertama dari
            </p>
            <p className="text-sm font-semibold text-earth-gold-light mt-1 uppercase tracking-wide">
              Bpk. Sarif Saripudin
            </p>
            <p className="text-xs font-light text-earth-beige/80">
              &amp; Ibu Nurhayati
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
