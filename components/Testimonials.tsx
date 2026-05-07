'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Anjali Menon',
    image: 'https://loremflickr.com/150/150/face,woman/all?lock=1',
    text: 'Absolutely the best salon experience in Kochi! The staff is incredibly professional, and my hair transformation was beyond my expectations. The luxury vibe is just a bonus.',
  },
  {
    name: 'Rahul Nair',
    image: 'https://loremflickr.com/150/150/face,man/all?lock=2',
    text: 'Premium service right from the moment you step in. The beard grooming and facial were exceptionally relaxing. Highly recommend for any gentleman looking for top-notch care.',
  },
  {
    name: 'Sarah Thomas',
    image: 'https://loremflickr.com/150/150/face,woman/all?lock=3',
    text: 'I got my bridal makeup done here and they made me feel like an absolute queen. The attention to detail and the hygiene standards are impeccable.',
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-ink relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
           <motion.span 
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm"
           >
             Client Diaries
           </motion.span>
           <motion.h2 
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="mt-4 font-serif text-4xl md:text-5xl text-white tracking-tight"
           >
             Words of <span className="italic text-gold-400">Praise</span>
           </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="bg-charcoal p-8 rounded-3xl border border-white/5 relative"
            >
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <p className="text-gray-300 font-light italic leading-relaxed mb-8">
                &quot;{review.text}&quot;
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white/10">
                  <Image src={review.image} alt={review.name} fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <span className="text-white font-medium tracking-wide text-sm">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
