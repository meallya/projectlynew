import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const projects = [
  { id: 1, title: 'Kala — Mindfulness App', category: 'Product Design', bg: '#F5F3F0' },
  { id: 2, title: 'Rupa — Art Marketplace', category: 'Web Development', bg: '#F0F4F5' },
  { id: 3, title: 'Bumi — Eco Tracker', category: 'Brand Identity', bg: '#F3F0F5' },
  { id: 4, title: 'Sana — Travel Journal', category: 'UI/UX Design', bg: '#F5F5F0' },
  { id: 5, title: 'Citra — Photo Platform', category: 'Full Product', bg: '#F0F3F5' },
  { id: 6, title: 'Loka — Community App', category: 'Design System', bg: '#F5F1F0' },
];

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="work" className="px-6 lg:px-8 py-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm text-[#9ba4b4] mb-4 uppercase tracking-[0.2em] font-medium">
            Selected Work
          </p>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight">
            Projects we've shaped
            <br />
            with care.
          </h2>
        </motion.div>

        {/* Instagram-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
              style={{ backgroundColor: project.bg }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 0.95 }}
            >
              {/* Subtle circle decoration */}
              <motion.div 
                className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full border-2 border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 90 }}
                transition={{ duration: 0.3 }}
              />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <motion.div 
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ y: 10 }}
                  whileHover={{ y: 0 }}
                >
                  <p className="text-xs text-[#9ba4b4] mb-1 uppercase tracking-widest">{project.category}</p>
                  <h3 className="text-lg font-medium text-[#1c2a51] leading-tight">{project.title}</h3>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}