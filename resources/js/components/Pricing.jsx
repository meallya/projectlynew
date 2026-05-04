import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const plans = [
  {
    name: 'Basic',
    subtitle: 'Tugas & Ringan',
    description: 'Untuk tugas sekolah, kuliah sederhana, dan kebutuhan kecil.',
    price: '10K — 50K',
    period: 'per task',
    features: [
      'Tugas SD, SMP, SMA/K',
      'Microsoft Word, Excel, PowerPoint',
      'Voice Over (Rp 10K/menit)',
      'Revisi minor 1x gratis',
      'Estimasi 1–2 hari kerja',
    ]
  },
  {
    name: 'Standard',
    subtitle: 'Project & Konten',
    description: 'Untuk makalah, jurnal, desain, editing, dan kebutuhan menengah.',
    price: '50K — 300K',
    period: 'per project',
    features: [
      'Makalah, artikel, jurnal',
      'Desain grafis (poster, feed, logo)',
      'Editing video (CapCut Premium)',
      'Content writing (Rp 20K/200 kata)',
      'Revisi minor 1x gratis',
    ],
    highlighted: true
  },
  {
    name: 'Advanced',
    subtitle: 'Skripsi & Profesional',
    description: 'Untuk skripsi, desain profesional, dan project kompleks.',
    price: '300K+',
    period: 'per bab / project',
    features: [
      'Skripsi per bab & proposal',
      'Logo, branding, katalog, UI mockup',
      'Desain custom dari nol',
      'Tools: Illustrator, Indesign, Figma',
      'Revisi gratis 1x, selanjutnya berbayar',
    ]
  }
];

const policies = [
  {
    title: 'Revisi & Deadline',
    description: 'Revisi minor (format & typo) gratis 1x. Revisi besar dan deadline mepet dikenakan biaya tambahan 20–50%.',
  },
  {
    title: 'Konsultasi Gratis',
    description: 'Konsultasi untuk menyesuaikan kebutuhan dan harga. Hubungi via WhatsApp, DM, atau Email.',
  },
  {
    title: 'Jam Online',
    description: 'Online 06.00 pagi hingga 00.00 malam. Respon cepat & fleksibel — siap membantu kapanpun.',
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="pricing" className="px-6 lg:px-8 py-20 bg-[#fafbfc] relative overflow-hidden" ref={ref}>
      {/* Decorative circles */}
      <motion.div 
        className="absolute right-0 top-20 w-48 h-48 rounded-full border border-[#e5e8ec] opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm text-[#9ba4b4] mb-4 uppercase tracking-[0.2em] font-medium">
            Pricing
          </p>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight">
            Layanan & biaya
            <br />
            yang transparan.
          </h2>
          <p className="text-sm text-[#9ba4b4] mt-4 font-light">
            Harga estimasi. Kami akan sampaikan biaya pasti setelah diskusi singkat.
          </p>
        </motion.div>

        {/* 3 Card Pricing */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {plans.map((plan, index) => (
            <motion.div 
              key={index}
              className={`p-8 rounded-3xl transition-all duration-300 ${
                plan.highlighted 
                  ? 'bg-[#1c2a51] text-white shadow-lg scale-[1.02]' 
                  : 'bg-white hover:bg-white/80'
              }`}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="mb-6">
                <h3 className={`text-lg font-medium mb-1 ${plan.highlighted ? 'text-white' : 'text-[#1c2a51]'}`}>
                  {plan.name}
                </h3>
                <p className={`text-xs uppercase tracking-widest mb-2 ${plan.highlighted ? 'text-gray-300' : 'text-[#9ba4b4]'}`}>
                  {plan.subtitle}
                </p>
                <p className={`text-sm ${plan.highlighted ? 'text-gray-300' : 'text-[#9ba4b4]'}`}>
                  {plan.description}
                </p>
              </div>
              
              <div className="mb-6">
                <span className={`text-4xl font-light ${plan.highlighted ? 'text-white' : 'text-[#1c2a51]'}`}>
                  Rp {plan.price}
                </span>
                <span className={`text-sm ml-2 ${plan.highlighted ? 'text-gray-300' : 'text-[#9ba4b4]'}`}>
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <motion.li 
                    key={i}
                    className={`flex items-center gap-2 text-sm ${plan.highlighted ? 'text-gray-200' : 'text-[#394867]'}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 + i * 0.05 }}
                  >
                    <svg className={`w-4 h-4 flex-shrink-0 ${plan.highlighted ? 'text-white' : 'text-[#1c2a51]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              <motion.button
                className={`w-full py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  plan.highlighted 
                    ? 'bg-white text-[#1c2a51] hover:bg-gray-100 border-2 border-white' 
                    : 'border-2 border-[#1c2a51] text-[#1c2a51] hover:bg-[#1c2a51] hover:text-white bg-transparent'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Pilih Paket
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Policy & Info Cards */}
        <motion.div 
          className="grid md:grid-cols-3 gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {policies.map((policy, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-2xl bg-white border border-[#f0f2f5] hover:border-[#d1d5db] transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#1c2a51]" />
                <h4 className="text-sm font-medium text-[#1c2a51]">{policy.title}</h4>
              </div>
              <p className="text-sm text-[#9ba4b4] font-light leading-relaxed">
                {policy.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}