'use client';

import { motion } from 'motion/react';
import React, { useState } from 'react';

export function Booking() {
  const [status, setStatus] = useState<'' | 'success'>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate booking
    setTimeout(() => {
      setStatus('success');
    }, 1000);
  };

  return (
    <section id="booking" className="py-24 bg-charcoal relative overflow-hidden">
      {/* Decorative gradient for dark luxury feel */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent z-0 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-ink p-8 md:p-12 lg:p-16 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden"
        >
           {/* Inner decor */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-gold-600/10 rounded-full blur-3xl -z-10" />

           <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">Reserve Your <span className="italic text-gold-400">Slot</span></h2>
            <p className="text-gray-400 font-light text-sm max-w-md mx-auto">Book your appointment today and experience the pinnacle of luxury grooming.</p>
           </div>

           {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 border border-green-500/30">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="text-2xl text-white font-serif mb-2">Request Received!</h3>
                <p className="text-gray-400">We will call you shortly to confirm your slot.</p>
                <button onClick={() => setStatus('')} className="mt-8 text-gold-400 text-sm tracking-widest uppercase hover:underline">Book Another</button>
              </motion.div>
           ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-medium ml-2">Full Name</label>
                <input required type="text" className="w-full bg-charcoal border border-white/5 rounded-full px-6 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50 transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-medium ml-2">Phone Number</label>
                <input required type="tel" className="w-full bg-charcoal border border-white/5 rounded-full px-6 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50 transition-colors" placeholder="+91 98765 43210" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-medium ml-2">Service Needed</label>
                <select required defaultValue="" className="w-full bg-charcoal border border-white/5 rounded-full px-6 py-4 text-white focus:outline-none focus:border-gold-500/50 transition-colors appearance-none cursor-pointer">
                  <option value="" disabled className="text-gray-600">Select a service</option>
                  <option value="haircut">Haircut & Styling</option>
                  <option value="color">Hair Color / Keratin</option>
                  <option value="facial">Facial & Skin</option>
                  <option value="bridal">Bridal Makeup</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-medium ml-2">Preferred Date</label>
                <input required type="date" className="w-full bg-charcoal border border-white/5 rounded-full px-6 py-4 text-white focus:outline-none focus:border-gold-500/50 transition-colors min-h-[58px]" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-medium ml-2">Any special requests?</label>
                <textarea rows={3} className="w-full bg-charcoal border border-white/5 rounded-3xl px-6 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50 transition-colors resize-none" placeholder="Tell us what you're looking for..."></textarea>
              </div>
              
              <div className="md:col-span-2 text-center mt-6">
                <button type="submit" className="bg-gold-500 hover:bg-white text-black px-12 py-4 rounded-full text-sm font-bold tracking-widest uppercase transition-colors duration-300 w-full md:w-auto">
                  Confirm Booking details
                </button>
              </div>
            </form>
           )}
        </motion.div>
      </div>
    </section>
  );
}
