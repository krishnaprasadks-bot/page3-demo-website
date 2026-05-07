'use client';

import Link from 'next/link';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 text-center md:text-left">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center justify-center md:justify-start gap-2 mb-6">
              <span className="font-serif text-2xl font-bold tracking-tight text-white hover:text-gold-400 transition-colors">
                PAGE3 <span className="font-sans font-light text-gold-500 text-base">KOCHI</span>
              </span>
            </Link>
            <p className="text-gray-400 font-light text-sm max-w-sm leading-relaxed mb-6">
              Redefining luxury grooming and haircare in Kochi. Experience the perfect blend of modern style and timeless elegance.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-charcoal border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all text-white">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-charcoal border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all text-white">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-charcoal border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all text-white">
                <Twitter size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="#about" className="text-gray-400 hover:text-gold-400 text-sm font-light transition-colors">About Us</Link></li>
              <li><Link href="#services" className="text-gray-400 hover:text-gold-400 text-sm font-light transition-colors">Services</Link></li>
              <li><Link href="#gallery" className="text-gray-400 hover:text-gold-400 text-sm font-light transition-colors">Gallery</Link></li>
              <li><Link href="#testimonials" className="text-gray-400 hover:text-gold-400 text-sm font-light transition-colors">Testimonials</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-sm">Legal</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-gray-400 hover:text-gold-400 text-sm font-light transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-gold-400 text-sm font-light transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs font-light tracking-wider">
            &copy; {new Date().getFullYear()} Kochi Premium Salon. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs font-light tracking-wider">
            Designed for Elegance
          </p>
        </div>
      </div>
    </footer>
  );
}
