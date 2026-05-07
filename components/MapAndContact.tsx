'use client';

import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';
import { motion } from 'motion/react';

export function MapAndContact() {
  return (
    <section id="contact" className="py-24 bg-ink border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <div className="text-center lg:text-left">
           <motion.span 
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm"
           >
             Reach Us
           </motion.span>
           <motion.h2 
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="mt-4 font-serif text-4xl md:text-5xl text-white tracking-tight mb-12"
           >
             Visit Our <span className="italic text-gold-400">Studio</span>
           </motion.h2>

           <div className="space-y-8">
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="flex flex-col items-center lg:flex-row lg:items-start gap-4"
              >
               <div className="w-10 h-10 rounded-full bg-charcoal border border-white/5 flex items-center justify-center shrink-0">
                 <MapPin className="w-4 h-4 text-gold-400" />
               </div>
               <div>
                 <h4 className="text-white font-medium mb-1 tracking-wide">Location</h4>
                 <p className="text-gray-400 font-light text-sm leading-relaxed">
                   Page3 Kochi Premium Salon<br/>
                   MG Road, Ernakulam,<br/>
                   Kochi, Kerala 682016
                 </p>
               </div>
             </motion.div>

             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3 }}
               className="flex flex-col items-center lg:flex-row lg:items-start gap-4"
              >
               <div className="w-10 h-10 rounded-full bg-charcoal border border-white/5 flex items-center justify-center shrink-0">
                 <Phone className="w-4 h-4 text-gold-400" />
               </div>
               <div>
                 <h4 className="text-white font-medium mb-1 tracking-wide">Contact</h4>
                 <p className="text-gray-400 font-light text-sm mb-1">+91 98765 43210</p>
                 <p className="text-gray-400 font-light text-sm">hello@kochisalon.com</p>
               </div>
             </motion.div>

             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.4 }}
               className="flex flex-col items-center lg:flex-row lg:items-start gap-4"
              >
               <div className="w-10 h-10 rounded-full bg-charcoal border border-white/5 flex items-center justify-center shrink-0">
                 <Clock className="w-4 h-4 text-gold-400" />
               </div>
               <div>
                 <h4 className="text-white font-medium mb-1 tracking-wide">Opening Hours</h4>
                 <p className="text-gray-400 font-light text-sm">Mon - Sun: 9:00 AM - 9:00 PM</p>
               </div>
             </motion.div>
           </div>
        </div>

        {/* Map */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="h-[400px] lg:h-auto rounded-3xl overflow-hidden grayscale contrast-[1.2] border border-white/10 opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-700"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125744.13576629994!2d76.22557454238541!3d9.9826880016029!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d514abec6bf%3A0xbd582caa5844192!2sKochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1707923456789!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>

      </div>
    </section>
  );
}
