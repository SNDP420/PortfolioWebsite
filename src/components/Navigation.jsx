import React from 'react';
import { motion } from 'framer-motion';

const navLinks = ['Home', 'About', 'Projects', 'Contact'];

const Navigation = () => {
  return (
    <motion.nav
      aria-label="Main"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-3"
    >
      <div className="glass px-5 sm:px-8 py-3 rounded-full flex gap-4 sm:gap-8 items-center border border-white/10 shadow-2xl shadow-black/50">
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-xs sm:text-sm font-medium text-white/80 hover:text-cyber-lime focus-visible:text-cyber-lime transition-colors tracking-wide"
          >
            {link}
          </a>
        ))}
      </div>
    </motion.nav>
  );
};

export default Navigation;
