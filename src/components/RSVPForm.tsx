/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Send, CheckCircle2, MessageCircle, Info } from 'lucide-react';
import { RSVP } from '../types';

export default function RSVPForm() {
  const [showForm, setShowForm] = useState(false);
  const [presence, setPresence] = useState<'Hadir' | 'Tidak Hadir'>('Hadir');
  const [name, setName] = useState('');
  const [guestsCount, setGuestsCount] = useState(1);
  const [wishes, setWishes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [guestList, setGuestList] = useState<RSVP[]>([]);

  // Load RSVPs on mount
  useEffect(() => {
    const saved = localStorage.getItem('kael_dewinda_rsvps');
    if (saved) {
      try {
        setGuestList(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Seed initial congratulator list so guest book isn't empty on load
      const seedData: RSVP[] = [
        {
          id: 'seed-1',
          name: 'Nita Puspita',
          presence: 'Hadir',
          guestsCount: 2,
          wishes: 'Baarakallahu laka wa baaraka ‘alaika wa jama‘a bainakuma fii khair. Selamat ya Kael dan dewindaa! Semoga lancar sampai hari H yaa!',
          createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        },
        {
          id: 'seed-2',
          name: 'Bagas Attallah',
          presence: 'Hadir',
          guestsCount: 1,
          wishes: 'Selamat untuk kak Kael & Dewinda! Semoga berkah dan rukun selalu, bahagia sampai maut memisahkan.',
          createdAt: new Date(Date.now() - 3600000).toISOString(),
        },
      ];
      setGuestList(seedData);
      localStorage.setItem('kael_dewinda_rsvps', JSON.stringify(seedData));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !wishes.trim()) return;

    const newRsvp: RSVP = {
      id: Math.random().toString(),
      name,
      presence,
      guestsCount: presence === 'Hadir' ? guestsCount : 0,
      wishes,
      createdAt: new Date().toISOString(),
    };

    const updatedList = [newRsvp, ...guestList];
    setGuestList(updatedList);
    localStorage.setItem('kael_dewinda_rsvps', JSON.stringify(updatedList));

    setIsSubmitted(true);
    setName('');
    setWishes('');
    setGuestsCount(1);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setShowForm(false);
    }, 3000);
  };

  const dressCodes = [
    { name: 'Dark Brown', hex: '#4A3525', label: 'Cokelat Tua' },
    { name: 'Mocha', hex: '#6E5542', label: 'Mocha' },
    { name: 'Latte', hex: '#AA917C', label: 'Latte' },
    { name: 'Beige', hex: '#FDFBF7', label: 'Beige' },
    { name: 'Cream', hex: '#F5EFEB', label: 'Cream' },
  ];

  return (
    <section 
      id="rsvp-section"
      className="relative py-24 px-6 bg-earth-beige select-none overflow-hidden pattern-lace border-b border-earth-cream"
    >
      <div className="max-w-md mx-auto">
        
        {/* Ribbon Header Container */}
        <div className="relative flex flex-col items-center select-none mb-12">
          
          {/* Silver Ribbon tied in a butterfly knot SVG */}
          <div className="relative z-30 flex flex-col items-center">
            
            {/* Elegant Silver/Grey Butterfly Bow Knot */}
            <svg 
              width="50" 
              height="35" 
              viewBox="0 0 100 70" 
              className="text-slate-400 drop-shadow-md fill-current"
            >
              {/* Left Wing */}
              <path d="M45 35 C15 5 5 15 5 35 C5 55 15 65 45 35 Z" />
              {/* Right Wing */}
              <path d="M55 35 C85 5 95 15 95 35 C95 55 85 65 55 35 Z" />
              {/* Left Little Bow loop */}
              <path d="M48 35 C35 20 30 25 35 35 C30 45 35 50 48 35 Z" className="opacity-90" />
              {/* Right Little Bow loop */}
              <path d="M52 35 C65 20 70 25 65 35 C70 45 65 50 52 35 Z" className="opacity-90" />
              {/* Center Knot Circle */}
              <circle cx="50" cy="35" r="8" className="fill-slate-300 stroke-slate-400 stroke-2" />
            </svg>

            {/* Silver Ribbon Tails Trailing downwards */}
            {/* Extends 160px down to connect directly into the Heart pouch pocket */}
            <div className="w-[10px] h-36 bg-gradient-to-b from-slate-300 via-slate-400 to-slate-200 shadow z-20" />
          </div>

          {/* Hanging White Lace Heart Pouch (RSVP DI SINI button) */}
          <motion.button
            onClick={() => setShowForm(!showForm)}
            className="absolute top-[165px] z-30 mx-auto w-36 h-36 bg-white rounded-full flex flex-col items-center justify-center border-4 border-earth-cream shadow-xl cursor-pointer hover:border-earth-gold transition-colors"
            whileHover={{ scale: 1.05, y: 5 }}
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          >
            {/* Lace pattern circle border */}
            <div className="absolute inset-1.5 rounded-full border-2 border-dashed border-earth-gold/40 flex flex-col items-center justify-center p-3">
              <Heart className="w-8 h-8 text-rose-500 fill-rose-500 animate-pulse mb-1" />
              <span className="font-serif text-[11px] font-extrabold text-earth-dark tracking-widest text-center mt-1">
                RSVP<br />DI SINI
              </span>
            </div>
            
            {/* Small hanging beads beneath heart */}
            <div className="absolute -bottom-2 w-1.5 h-1.5 rounded-full bg-slate-300 opacity-80" />
          </motion.button>
        </div>

        {/* Space Spacer to account for absolute hanging layout */}
        <div className="h-44" />

        {/* Dynamic Display of Form Card */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="overflow-hidden mb-12"
            >
              <div id="rsvp-card" className="bg-earth-dark text-earth-cream p-6 md:p-8 rounded-2xl border border-earth-gold/20 shadow-2xl relative z-10">
                <h4 className="font-serif text-xl font-bold text-center text-earth-gold mb-2 uppercase">Konfirmasi Kehadiran</h4>
                <p className="text-[10px] text-center font-light text-earth-beige/85 mb-6">Silakan isi formulir di bawah ini untuk mengonfirmasi kehadiran Anda.</p>

                {isSubmitted ? (
                  /* Success Feedback Animation */
                  <motion.div 
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="flex flex-col items-center py-10 text-center"
                  >
                    <CheckCircle2 className="w-16 h-16 text-emerald-400 mb-4 animate-bounce" />
                    <span className="font-serif text-lg font-bold text-earth-beige uppercase tracking-wide">RSVP Terkirim!</span>
                    <p className="text-xs font-light text-earth-cream/80 mt-2">Terima kasih atas konfirmasi dan ucapan doa restu Anda.</p>
                  </motion.div>
                ) : (
                  /* Standard Input Form */
                  <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    {/* Name Input */}
                    <div className="flex flex-col">
                      <label className="text-xs font-bold uppercase tracking-widest text-earth-gold mb-1.5">Nama Anda</label>
                      <input 
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Masukkan nama lengkap"
                        className="w-full px-4 py-2.5 rounded-lg bg-earth-mocha/30 border border-earth-gold/20 text-earth-beige placeholder-earth-beige/45 focus:outline-none focus:border-earth-gold text-xs font-medium"
                      />
                    </div>

                    {/* Presence Select Radio Button */}
                    <div className="flex flex-col">
                      <label className="text-xs font-bold uppercase tracking-widest text-earth-gold mb-1.5">Konfirmasi</label>
                      <div className="grid grid-cols-2 gap-4">
                        <label className={`flex items-center justify-center gap-2 p-3 rounded-lg border cursor-pointer transition-all ${
                          presence === 'Hadir' 
                            ? 'bg-earth-gold text-earth-dark border-earth-gold font-bold' 
                            : 'bg-earth-mocha/20 border-earth-cream/10 text-earth-beige'
                        }`}>
                          <input 
                            type="radio" 
                            name="presence"
                            value="Hadir"
                            checked={presence === 'Hadir'}
                            onChange={() => setPresence('Hadir')}
                            className="hidden"
                          />
                          <span className="text-xs tracking-wider">Hadir</span>
                        </label>
                        
                        <label className={`flex items-center justify-center gap-2 p-3 rounded-lg border cursor-pointer transition-all ${
                          presence === 'Tidak Hadir' 
                            ? 'bg-earth-gold text-earth-dark border-earth-gold font-bold' 
                            : 'bg-earth-mocha/20 border-earth-cream/10 text-earth-beige'
                        }`}>
                          <input 
                            type="radio" 
                            name="presence"
                            value="Tidak Hadir"
                            checked={presence === 'Tidak Hadir'}
                            onChange={() => setPresence('Tidak Hadir')}
                            className="hidden"
                          />
                          <span className="text-xs tracking-wider">Tidak Hadir</span>
                        </label>
                      </div>
                    </div>

                    {/* Guest Count if attending */}
                    {presence === 'Hadir' && (
                      <motion.div 
                        className="flex flex-col"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                      >
                        <label className="text-xs font-bold uppercase tracking-widest text-earth-gold mb-1.5">Jumlah Kehadiran</label>
                        <input 
                          type="number"
                          min="1"
                          max="10"
                          value={guestsCount}
                          onChange={(e) => setGuestsCount(parseInt(e.target.value) || 1)}
                          className="w-full px-4 py-2.5 rounded-lg bg-earth-mocha/30 border border-earth-gold/20 text-earth-beige focus:outline-none focus:border-earth-gold text-xs font-medium"
                        />
                      </motion.div>
                    )}

                    {/* Messages wishes Textarea */}
                    <div className="flex flex-col">
                      <label className="text-xs font-bold uppercase tracking-widest text-earth-gold mb-1.5">Ucapan &amp; Doa Restu</label>
                      <textarea 
                        required
                        rows={3}
                        value={wishes}
                        onChange={(e) => setWishes(e.target.value)}
                        placeholder="Tuliskan doa ucapan selamat dan berkah"
                        className="w-full px-4 py-2.5 rounded-lg bg-earth-mocha/30 border border-earth-gold/20 text-earth-beige placeholder-earth-beige/45 focus:outline-none focus:border-earth-gold text-xs font-medium resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-earth-gold text-earth-dark p-3.5 rounded-lg hover:bg-earth-gold-light border-0 font-bold text-xs uppercase tracking-widest cursor-pointer shadow-md active:scale-[0.98] transition-all"
                    >
                      <Send className="w-3.5 h-3.5 fill-current" />
                      <span>Kirim RSVP</span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Guest wishes Board / Guestbook list */}
        <div className="mt-8 mb-16 text-left">
          <div className="flex items-center gap-2 mb-4">
            <MessageCircle className="w-4 h-4 text-earth-mocha" />
            <span className="font-serif text-sm font-bold text-earth-dark uppercase tracking-wider">Doa &amp; Ucapan Tamu</span>
          </div>

          <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1 bg-white/50 p-4 rounded-xl border border-earth-cream shadow-inner custom-scrollbar">
            {guestList.length === 0 ? (
              <p className="text-xs text-center italic text-earth-latte py-4">Belum ada ucapan...</p>
            ) : (
              guestList.map((g) => (
                <div key={g.id} className="p-3 bg-white rounded-lg border border-earth-cream shadow-sm text-xs">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-earth-dark">{g.name}</span>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-mono tracking-wider uppercase ${
                      g.presence === 'Hadir' 
                        ? 'bg-emerald-100 text-emerald-800 font-semibold' 
                        : 'bg-rose-100 text-rose-800 font-semibold'
                    }`}>
                      {g.presence} {g.presence === 'Hadir' && `(${g.guestsCount} Org)`}
                    </span>
                  </div>
                  <p className="text-earth-mocha italic leading-relaxed mt-1 font-sans">{g.wishes}</p>
                  <span className="text-[9px] text-earth-latte/70 font-mono mt-1.5 block">
                    {new Date(g.createdAt).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Dress Code Section (Di bawah RSVP) */}
        <motion.div 
          className="mt-16 pt-8 border-t border-earth-cream text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center gap-1.5 text-earth-mocha items-center mb-4">
            <Info className="w-4 h-4" />
            <span className="font-serif text-sm font-bold uppercase tracking-wider">Dress Code Nuance</span>
          </div>
          
          <p className="text-xs text-earth-mocha/90 font-light max-w-sm mx-auto mb-6 leading-relaxed">
            Demi kenyamanan dan keselarasan visual berseri dalam momentum bahagia kami, tamu undangan diharapkan mengenakan pakaian formal bernuansa warna <span className="font-semibold text-earth-dark italic">Earth Tone</span> berikut:
          </p>

          {/* 5 Fabric swatch circles with gradients from dark brown to cream */}
          <div className="flex justify-center gap-3.5 select-none hover:scale-[1.01] transition-transform duration-300">
            {dressCodes.map((code) => (
              <div 
                key={code.name} 
                className="flex flex-col items-center gap-1.5 group cursor-pointer"
              >
                {/* Visual Circle with shadow and subtle scale hover */}
                <div 
                  className="w-10 h-10 rounded-full shadow-md border-2 border-white relative transition-transform duration-300 group-hover:scale-110"
                  style={{ 
                    backgroundColor: code.hex,
                    backgroundImage: code.name === 'Dark Brown' 
                      ? `linear-gradient(135deg, ${code.hex} 0%, #302016 100%)`
                      : code.name === 'Mocha'
                      ? `linear-gradient(135deg, ${code.hex} 0%, #4E3E2E 100%)`
                      : code.name === 'Latte'
                      ? `linear-gradient(135deg, ${code.hex} 0%, #826E5D 100%)`
                      : code.name === 'Beige'
                      ? `linear-gradient(135deg, ${code.hex} 0%, #EFEBE5 100%)`
                      : `linear-gradient(135deg, ${code.hex} 0%, #E3DBD7 100%)`
                  }}
                >
                  {/* Sheen reflection inside swatches */}
                  <div className="absolute inset-x-0 top-0 h-[45%] bg-white/10 rounded-t-full pointer-events-none" />
                </div>
                
                {/* Fabric name */}
                <span className="text-[10px] uppercase font-bold text-earth-mocha tracking-wider">
                  {code.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
