'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const images = [
  { src: 'https://image.wedmegood.com/resized-nw/700X/wp-content/uploads/2017/09/c1d47984ba1667723d18a28e5e30792d.jpg', alt: 'Bridal Hairstyle', span: 'col-span-1 row-span-2' },
  { src: 'https://5.imimg.com/data5/SELLER/Default/2022/2/CB/YY/UN/47412176/new-product-500x500.jpeg', alt: 'Hair Styling', span: 'col-span-1 row-span-1' },
  { src: 'https://cdn.cosmetize.com/blog/uploads/2020/08/How-to-Style-Men%E2%80%99s-Hair-%E2%80%94-10-Useful-Tips.jpg', alt: 'Men Hair Styling', span: 'col-span-1 row-span-1 md:col-span-2' },
  { src: 'https://sohnijuneja.com/wp-content/uploads/2025/08/new-product.jpeg', alt: 'Women Hairstyle', span: 'col-span-1 row-span-2' },
  { src: 'https://www.mbmmakeupstudio.com/wp-content/uploads/2021/10/hair-styling-course-in-Delhi.jpg', alt: 'Hair Styling Course', span: 'col-span-1 row-span-1' },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm"
            >
              Our Portfolio
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-4 font-serif text-4xl md:text-5xl text-white tracking-tight"
            >
              Salon <span className="italic text-gold-400">Gallery</span>
            </motion.h2>
          </div>
          <motion.a 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            href="#"
            className="hidden md:inline-block text-xs uppercase tracking-widest hover:text-gold-400 transition-colors border-b border-transparent hover:border-gold-400 pb-1"
          >
            Follow on Instagram &rarr;
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-auto gap-4 lg:gap-6 auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-3xl overflow-hidden group ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
