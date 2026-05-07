'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative h-[100svh] flex items-center justify-center overflow-hidden w-full bg-charcoal">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1920&q=80")' }}
      ></div>
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/40 to-black/90"></div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-gold-400 font-medium tracking-[0.2em] uppercase text-sm md:text-base block mb-6 drop-shadow-md">
            Welcome to the height of luxury
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white mb-6 tracking-tight drop-shadow-lg"
        >
          Redefine Your <span className="font-serif italic text-gold-400">Style</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-gray-200 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 tracking-wide drop-shadow-md"
        >
          Premium Hair, Beauty & Grooming Experience in Kochi. Discover the art of personalized styling.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-[90%] sm:w-auto mx-auto"
        >
          <Link 
            href="#booking"
            className="w-full sm:w-auto bg-gold-500 hover:bg-white text-black px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase transition-colors duration-300 transform hover:scale-105"
          >
            Book Appointment
          </Link>
          <Link 
            href="#services"
            className="w-full sm:w-auto font-sans border flex items-center justify-center border-white/30 hover:border-white text-white bg-black/30 backdrop-blur-sm px-8 py-4 rounded-full text-sm font-medium tracking-widest uppercase transition-all duration-300"
          >
            View Services
          </Link>
        </motion.div>
      </div>

      {/* Floating social proof */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="hidden md:flex absolute bottom-10 right-6 md:right-10 z-20 items-center gap-4 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10"
      >
        <div className="flex -space-x-4">
          {[1,2,3,4].map((i) => (
            <div key={i} className="relative w-10 h-10 rounded-full border-2 border-black overflow-hidden">
             <Image src={`https://loremflickr.com/50/50/face,portrait/all?lock=${i}`} alt="Client" fill className="object-cover" referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
        <div className="flex flex-col">
          <span className="text-white font-bold text-sm">5000+</span>
          <span className="text-gray-300 text-xs uppercase tracking-wider">Happy Clients</span>
        </div>
      </motion.div>
    </section>
  );
}
