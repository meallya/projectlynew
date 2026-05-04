import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Philosophy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="px-6 lg:px-8 py-20 bg-[#fafbfc] relative overflow-hidden" ref={ref}>
      {/* Subtle circle decoration with animation */}
      <motion.div 
        className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border-2 border-[#e8eaef] opacity-30"
        initial={{ scale: 0, x: 100 }}
        animate={isInView ? { scale: 1, x: 0 } : {}}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <p className="text-sm text-[#9ba4b4] mb-6 uppercase tracking-[0.2em] font-medium">
              Our Belief
            </p>
            <h2 className="text-3xl md:text-4xl font-light leading-tight mb-6 tracking-tight">
              Less noise,
              <br />
              more meaning.
            </h2>
          </motion.div>
          
          <motion.div 
            className="space-y-6 text-lg text-[#394867] font-light leading-relaxed"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <p>
              We believe the best digital work comes from clarity, 
              not complexity. Every pixel, every line of code, 
              every interaction should have purpose.
            </p>
            <p>
              As a studio of three, we stay small on purpose. 
              It means we listen more, understand deeper, 
              and build things that truly matter.
            </p>
            {/* <p className="text-[#9ba4b4] text-base italic">
              — Founded in 2024, working remotely from Jakarta & Bali.
            </p> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
}