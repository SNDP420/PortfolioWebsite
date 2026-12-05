import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="relative w-full max-w-7xl mx-auto py-24 px-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="glass rounded-[2.5rem] p-10 md:p-20 relative overflow-hidden text-center flex flex-col items-center border-white/10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.15)_0%,transparent_70%)] z-0" />

        <div className="relative z-10 flex flex-col items-center max-w-3xl">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 tracking-tighter">
            Let's work{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-cyber-lime">
              together.
            </span>
          </h2>

          <p className="text-xl text-white/70 mb-10 max-w-xl">
            I'm looking for an internship and open to remote work. If you have a role or a
            question, send me an email and I'll reply as soon as I can.
          </p>

          <a
            href="mailto:sandeepgrg939@gmail.com"
            className="group inline-flex items-center gap-3 px-9 py-4 font-semibold text-black bg-white rounded-full transition-transform hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyber-lime"
          >
            <span className="text-lg">Email me</span>
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-4 px-2 text-white/60 text-sm">
        <p>&copy; {new Date().getFullYear()} Sandeep Gurung</p>
        <div className="flex items-center gap-6">
          <a href="https://github.com/SNDP420" target="_blank" rel="noopener noreferrer" className="hover:text-cyber-lime transition-colors">GitHub</a>
          <a href="mailto:sandeepgrg939@gmail.com" className="hover:text-cyber-lime transition-colors">sandeepgrg939@gmail.com</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
