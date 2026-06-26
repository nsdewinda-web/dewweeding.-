/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MapPin, Navigation, Compass } from 'lucide-react';

export default function LocationMap() {
  const address = "Kp ci bitung desa nagrak kecamatan sukaraja kab bogor (Di kediaman mempelai wanita)";
  
  // Safe deep link search tags
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(address)}&navigate=yes`;

  return (
    <section 
      id="location-section"
      className="relative py-24 px-6 bg-earth-beige select-none overflow-hidden pattern-lace border-b border-earth-cream"
    >
      <div className="max-w-md mx-auto text-center">
        
        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-earth-mocha font-semibold">Lokasi Acara</span>
          <h3 className="font-serif text-2xl md:text-3xl text-earth-dark font-semibold mt-1">Kediaman Mempelai</h3>
          <div className="h-[2px] w-12 bg-earth-gold mx-auto mt-3" />
        </motion.div>

        {/* Address framed inside a beautiful white round lace (renda putih bulat) */}
        <motion.div
          className="relative mx-auto w-72 h-72 rounded-full bg-white flex flex-col justify-center items-center p-8 shadow-xl border-4 border-earth-cream overflow-hidden"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Lace-trimmed dotted circle border */}
          <div className="absolute inset-2 rounded-full border-2 border-dashed border-earth-gold/40 pointer-events-none" />
          
          {/* Subtle floral graphic in lace background */}
          <div className="absolute inset-6 rounded-full border border-earth-cream/70 bg-[radial-gradient(circle_at_center,_#faf6f0_1px,_transparent_1.5px)] bg-[length:16px_16px] -z-10 opacity-30" />

          {/* Location Content inside */}
          <div className="relative z-10 flex flex-col items-center">
            <span className="p-2.5 rounded-full bg-earth-dark text-earth-gold mb-3 shadow">
              <MapPin className="w-5 h-5 text-earth-gold" />
            </span>
            
            <span className="font-serif text-sm font-bold text-earth-mocha uppercase tracking-wider mb-2">Kediaman Wanita</span>
            
            <p className="text-xs font-medium text-earth-dark/90 leading-relaxed px-2 font-sans select-all">
              Kp. Cibitung, Desa Nagrak, Kecamatan Sukaraja, Kab. Bogor
            </p>
            
            <span className="text-[10px] italic text-earth-latte font-serif mt-3 block">
              (Belakang Balai Desa Nagrak)
            </span>
          </div>
        </motion.div>

        {/* Interactive map button navigation */}
        <motion.div 
          className="mt-12 flex flex-col sm:flex-row justify-center gap-4 px-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {/* Google Maps Button */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[140px] flex items-center justify-center gap-2 bg-earth-dark/95 text-earth-beige px-6 py-3.5 rounded-full hover:bg-earth-dark border border-earth-gold text-xs font-semibold uppercase tracking-wider shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <Navigation className="w-4 h-4 text-earth-gold fill-earth-gold" />
            <span>Google Maps</span>
          </a>

          {/* Waze Button */}
          <a
            href={wazeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[140px] flex items-center justify-center gap-2 bg-white text-earth-dark px-6 py-3.5 rounded-full hover:bg-earth-cream border border-earth-latte/50 text-xs font-semibold uppercase tracking-wider shadow hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <Compass className="w-4 h-4 text-earth-mocha" />
            <span>Waze Navigate</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
