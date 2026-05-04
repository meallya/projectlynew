import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Fungsi untuk scroll ke section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsOpen(false);
    }
  };

  // Fungsi untuk scroll ke paling atas (home) - reset semua active
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection(''); // Reset active section
    setIsOpen(false);
  };

  // Deteksi section yang sedang aktif saat scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['services', 'work', 'process', 'pricing'];
      const scrollPosition = window.scrollY + 100;

      // Jika di paling atas (home), tidak ada yang aktif
      if (window.scrollY < 100) {
        setActiveSection('');
        return;
      }

      // Cek section mana yang sedang visible
      let currentSection = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const bottom = top + element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < bottom) {
            currentSection = section;
            break;
          }
        }
      }
      
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { 
      opacity: 1, 
      height: 'auto',
      transition: { duration: 0.3, ease: 'easeInOut' }
    },
    exit: { 
      opacity: 0, 
      height: 0,
      transition: { duration: 0.2 }
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i) => ({ 
      opacity: 1, 
      x: 0,
      transition: { delay: i * 0.1, duration: 0.3 }
    })
  };

  const menuItems = [
    { label: 'Services', id: 'services' },
    { label: 'Work', id: 'work' },
    { label: 'Process', id: 'process' },
    { label: 'Pricing', id: 'pricing' }
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#f0f2f5]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Logo PNG + Teks Projectly */}
            <div className="flex items-center gap-2">
              <img 
                src="/images/logo.png" 
                alt="Projectly Logo" 
                className="h-8 w-auto"
              />
              <span className="text-lg font-semibold tracking-tight text-[#1c2a51]">
                Projectly
              </span>
            </div>
          </motion.button>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.label}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm transition-all duration-300 relative ${
                  activeSection === item.id 
                    ? 'text-[#1c2a51] font-medium' 
                    : 'text-[#9ba4b4] hover:text-[#1c2a51]'
                }`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.4 }}
                whileHover={{ y: -1 }}
              >
                {item.label}
                {/* Indicator dot untuk active section */}
                {activeSection === item.id && (
                  <motion.div 
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#1c2a51] rounded-full"
                    layoutId="activeIndicator"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
            <motion.button 
              className="bg-[#1c2a51] text-white text-sm px-5 py-2 rounded-full hover:bg-[#394867] transition-colors"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start a Project
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <motion.button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-[#1c2a51]"
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              className="md:hidden py-4 border-t border-[#f0f2f5]"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="flex flex-col gap-4">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.label}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left text-sm py-2 transition-colors ${
                      activeSection === item.id 
                        ? 'text-[#1c2a51] font-medium' 
                        : 'text-[#9ba4b4] hover:text-[#1c2a51]'
                    }`}
                    variants={linkVariants}
                    custom={index}
                    initial="hidden"
                    animate="visible"
                  >
                    {item.label}
                  </motion.button>
                ))}
                <motion.button 
                  className="bg-[#1c2a51] text-white text-sm px-5 py-2 rounded-full hover:bg-[#394867] transition-colors w-fit"
                  variants={linkVariants}
                  custom={4}
                  initial="hidden"
                  animate="visible"
                >
                  Start a Project
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}