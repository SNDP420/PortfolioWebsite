import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layers } from 'lucide-react';

const tech = [
  'Java', 'Servlets / JSP', 'JDBC', 'MySQL', 'JavaScript',
  'HTML / CSS', 'React', 'Power BI', 'Git & GitHub', 'UML',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const About = () => {
  return (
    <section id="about" className="relative w-full max-w-7xl mx-auto py-24 px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={containerVariants}
        className="flex flex-col gap-12"
      >
        <div className="flex flex-col gap-4">
          <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-bold tracking-tight">
            About <span className="text-white/50">me.</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-xl text-white/70 max-w-2xl">
            I'm a final-year BSc (Hons) Computing student at Informatics College Pokhara.
            My coursework covers Java web development, software engineering and data analytics.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div variants={itemVariants} className="md:col-span-2 glass rounded-3xl p-8 md:p-10">
            <h3 className="text-2xl font-bold mb-4">What I'm working on</h3>
            <p className="text-white/70 leading-relaxed text-lg max-w-xl">
              My final year project is a multi-vendor platform where barbershops manage their own
              services, barbers, products and bookings, so customers can book online instead of
              waiting in line. I'm also growing my front-end skills with React and building
              small projects to add to my GitHub.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="glass rounded-3xl p-8">
            <h3 className="text-xl font-bold mb-6">Tools I use</h3>
            <ul className="flex flex-wrap gap-3">
              {tech.map((t) => (
                <li key={t} className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-white/90">
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="glass rounded-3xl p-8 flex flex-col items-center justify-center text-center gap-4">
            <Code2 className="w-10 h-10 text-sunset-orange" aria-hidden="true" />
            <span className="font-semibold text-lg">Full-stack Java web apps</span>
          </motion.div>
          <motion.div variants={itemVariants} className="glass rounded-3xl p-8 flex flex-col items-center justify-center text-center gap-4">
            <Database className="w-10 h-10 text-cyber-lime" aria-hidden="true" />
            <span className="font-semibold text-lg">Databases and dashboards</span>
          </motion.div>
          <motion.div variants={itemVariants} className="glass rounded-3xl p-8 flex flex-col items-center justify-center text-center gap-4">
            <Layers className="w-10 h-10 text-electric-blue" aria-hidden="true" />
            <span className="font-semibold text-lg">UML and system design</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
