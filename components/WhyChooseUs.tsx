'use client';

import { motion } from 'motion/react';
import { Award, CheckCircle, Heart, Star, ShieldCheck, Sparkles } from 'lucide-react';

const features = [
  { title: 'Certified Professionals', icon: Award },
  { title: 'Premium Products', icon: Sparkles },
  { title: 'Hygienic Environment', icon: ShieldCheck },
  { title: 'Personalized Consultation', icon: Heart },
  { title: 'Luxury Experience', icon: Star },
  { title: 'Affordable Packages', icon: CheckCircle },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-ink border-t border-white/5 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-gold-900/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="w-full lg:w-1/3 text-center lg:text-left">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm"
            >
              The Difference
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-4 font-serif text-4xl md:text-5xl text-white tracking-tight mb-6"
            >
              Why Choose <span className="italic text-gold-400">Us</span>
            </motion.h2>
            <motion.p
               initial={{ opacity: 0, y: 10 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="text-gray-400 font-light leading-relaxed mb-8"
            >
              We believe haircare and grooming is an art form. Every detail in our salon is curated to give you an unparalleled experience of luxury and precision.
            </motion.p>
          </div>

          <div className="w-full lg:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-charcoal p-6 rounded-2xl flex flex-col items-center text-center gap-4 hover:bg-white/5 transition-colors group cursor-pointer border border-white/5"
              >
                <div className="w-12 h-12 rounded-full bg-ink flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                  <feat.icon className="w-5 h-5 text-gold-400" />
                </div>
                <h4 className="text-white text-sm font-medium tracking-wide">{feat.title}</h4>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
