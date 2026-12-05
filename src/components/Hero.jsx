import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

// The CV file must be placed in the /public folder as SandeepGurung-CV.pdf
const cvUrl = `${import.meta.env.BASE_URL}SandeepGurung-CV.pdf`;

const facts = [
  ['Studying', 'BSc (Hons) Computing, final year'],
  ['College', 'Informatics College Pokhara'],
  ['Based in', 'Pokhara, Nepal'],
  ['Looking for', 'A front-end, back-end or full-stack internship'],
];

const Hero = () => {
  return (
    <section id="home" className="relative w-full max-w-7xl mx-auto min-h-screen flex items-center px-6 pt-28 pb-16">
      <div className="relative z-10 w-full grid lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="text-cyber-lime font-mono text-sm mb-4">Hi, I'm</p>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black leading-tight tracking-tighter">
              Sandeep <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-lime to-electric-blue">
                Gurung.
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="text-lg text-white/70 max-w-lg leading-relaxed"
          >
            I'm a Computing student who builds web applications and data dashboards.
            I'm looking for an internship where I can work on real products and keep learning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="flex flex-wrap items-center gap-4 mt-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-7 py-4 font-semibold text-black bg-cyber-lime rounded-full transition-transform hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={cvUrl}
              download
              className="inline-flex items-center gap-2 px-7 py-4 font-semibold text-white border border-white/30 rounded-full hover:border-cyber-lime hover:text-cyber-lime transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Download className="w-5 h-5" />
              Download CV
            </a>
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="glass rounded-3xl p-8 md:p-10 flex flex-col gap-6"
        >
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-cyber-lime font-mono">{label}</dt>
              <dd className="text-lg text-white/90 mt-1">{value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
