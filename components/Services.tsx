'use client';

import { motion } from 'motion/react';
import { Scissors, Palette, Sparkles, UserCheck, Droplet, Coffee, Crown } from 'lucide-react';

const services = [
  {
    title: 'Haircut & Styling',
    description: 'Precision cuts and contemporary styling tailored to your face shape and lifestyle.',
    icon: Scissors,
  },
  {
    title: 'Hair Coloring',
    description: 'From balayage to global color, using premium ammonia-free products.',
    icon: Palette,
  },
  {
    title: 'Keratin & Spa',
    description: 'Deep conditioning, smoothing, and restorative hair wellness treatments.',
    icon: Droplet,
  },
  {
    title: 'Bridal Makeup',
    description: 'Flawless, long-lasting bridal and party makeup by certified artists.',
    icon: Crown,
  },
  {
    title: 'Facials & Skin',
    description: 'Luxurious skin rejuvenation therapies using international clinical brands.',
    icon: Sparkles,
  },
  {
    title: 'Beard Grooming',
    description: 'Classic styling, trimming, and premium hot towel shaves for gentlemen.',
    icon: UserCheck,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
           <motion.span 
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm drop-shadow-md"
           >
             Our Offerings
           </motion.span>
           <motion.h2 
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="mt-4 font-serif text-4xl md:text-5xl text-white tracking-tight"
           >
             Premium <span className="italic text-gold-400">Services</span>
           </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative p-8 rounded-3xl bg-ink border border-white/5 hover:border-gold-500/30 transition-colors"
            >
              <div className="w-14 h-14 rounded-full bg-charcoal flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/5 group-hover:border-gold-500/50">
                <service.icon className="w-6 h-6 text-gold-400" />
              </div>
              <h3 className="text-xl font-medium text-white mb-3 font-serif tracking-wide">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">{service.description}</p>
              
              <a href="#booking" className="inline-flex items-center text-xs tracking-widest uppercase font-semibold text-white/70 group-hover:text-gold-400 transition-colors">
                Book Now <span className="ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">&rarr;</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
