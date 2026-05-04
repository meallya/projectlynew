import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  { step: '01', title: 'Listen', description: 'Kami mulai dengan memahami kebutuhan dan tujuanmu.' },
  { step: '02', title: 'Shape', description: 'Diskusi singkat untuk menyamakan arah dan solusi yang tepat.' },
  { step: '03', title: 'Build', description: 'Proses pengerjaan dilakukan dengan rapi dan terstruktur.' },
  { step: '04', title: 'Refine', description: 'Hasil diselesaikan dan disesuaikan dengan kesepakatan.' },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="process" className="px-6 lg:px-8 py-20 bg-[#fafbfc] relative overflow-hidden" ref={ref}>
      {/* Decorative circles with animation */}
      <motion.div 
        className="absolute left-1/4 -top-20 w-40 h-40 rounded-full border border-[#e5e8ec] opacity-30"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div 
        className="absolute right-10 bottom-10 w-20 h-20 rounded-full border-2 border-[#e5e8ec] opacity-40"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm text-[#9ba4b4] mb-4 uppercase tracking-[0.2em] font-medium">
            How We Work
          </p>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight">
            Simple, thoughtful,
            <br />
            collaborative process.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 md:gap-12">
          {steps.map((item, index) => (
            <motion.div 
              key={index} 
              className="relative"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
              whileHover={{ x: 5 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <motion.span 
                  className="text-sm text-[#9ba4b4] font-medium tracking-widest"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.15 }}
                >
                  {item.step}
                </motion.span>
                {index < steps.length - 1 && (
                  <motion.div 
                    className="hidden md:block flex-1 h-px bg-[#e5e8ec]"
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.7 + index * 0.15 }}
                  />
                )}
              </div>
              <h3 className="text-xl font-medium mb-2 tracking-tight">{item.title}</h3>
              <p className="text-[#394867] font-light leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}