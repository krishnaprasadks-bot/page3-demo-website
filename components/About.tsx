'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '5000+', label: 'Happy Clients' },
  { value: '15+', label: 'Expert Stylists' },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-ink relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gold-900/10 rounded-bl-[100px] blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Images */}
        <div className="relative mb-16 lg:mb-0 w-[90%] max-w-md mx-auto lg:w-full lg:max-w-none">
          <motion.div
             initial={{ opacity: 0, x: -40 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="relative aspect-[3/4] w-4/5 rounded-3xl overflow-hidden"
          >
            <Image 
              src="https://cdn.shopify.com/s/files/1/0591/6422/9806/files/traditional_bun_with_juda_pins.jpg?v=1750334277"
              alt="Advanced Bridal Hairstyling"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 40 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.3 }}
             className="absolute -bottom-10 -right-0 aspect-square w-1/2 rounded-3xl overflow-hidden border-4 border-ink"
          >
             <Image 
              src="https://zorainsstudio.com/wp-content/uploads/2021/01/Advanced-Bridal-Hairstyling-Course-Bangalore.jpg"
              alt="Hairstyling Course"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* Right: Content */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm drop-shadow-md">
              About Our Salon
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]">
              A Sanctuary of <br/><span className="text-gold-400 italic">Elegance</span> & Style
            </h2>
            
            <p className="mt-8 text-gray-400 font-light text-lg leading-relaxed">
              Located in the heart of Kochi, we offer a premium grooming and beauty experience designed for those who appreciate luxury. Our professional stylists combine world-class techniques with premium products to deliver flawless, personalized results in a deeply hygienic and relaxing environment.
            </p>

            <div className="mt-12 grid grid-cols-3 gap-6">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + (idx * 0.1) }}
                  className="flex flex-col gap-2"
                >
                  <span className="font-serif text-3xl md:text-4xl text-white">{stat.value}</span>
                  <span className="text-xs uppercase tracking-wider text-gold-400/80">{stat.label}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-12 border-b hover:text-gold-400 hover:border-gold-400 pb-1 text-sm tracking-widest uppercase transition-colors"
            >
              Discover Our Story &rarr;
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
