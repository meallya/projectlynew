import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="cta" className="px-6 lg:px-8 py-24 relative overflow-hidden" ref={ref}>
      {/* Large abstract circle with animation */}
      <motion.div 
        className="absolute -left-20 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-[#f0f2f5] opacity-50"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 10, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute right-40 top-10 w-16 h-16 rounded-full border-2 border-[#f0f2f5] opacity-60"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="max-w-2xl">
          <motion.p 
            className="text-sm text-[#9ba4b4] mb-4 uppercase tracking-[0.2em] font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Let’s Talk
          </motion.p>

          <motion.h2 
            className="text-3xl md:text-5xl font-light leading-tight mb-8 tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            Punya ide atau project
            <br />
            yang ingin dikembangkan?
          </motion.h2>
          
          <motion.p 
            className="text-lg text-[#394867] mb-10 font-light leading-relaxed max-w-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Ceritakan kebutuhanmu. Kami akan mendengarkan dan memberi masukan yang jujur — langsung ke intinya.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          >
            <motion.button 
              className="bg-[#1c2a51] text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-[#394867] transition-colors w-fit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Mulai Percakapan
            </motion.button>
            <motion.button 
              className="border border-[#d1d5db] text-[#1c2a51] px-8 py-4 rounded-full text-sm font-medium hover:border-[#1c2a51] transition-colors w-fit"
              whileHover={{ x: 5 }}
            >
              projectly@gmail.com
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}