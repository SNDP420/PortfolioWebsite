import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Barbershop booking and product-sales platform',
    status: 'Final Year Project, in progress',
    description:
      'A multi-vendor web platform where each barbershop manages its own services, barbers, products and appointments. Customers book online and can buy hair products. Planned features include online payment and loyalty points.',
    tech: ['Web application', 'Incremental methodology'],
    color: 'from-cyber-lime/20',
  },
  {
    id: 2,
    title: 'Pet Shop e-commerce application',
    status: 'Group coursework',
    description:
      'An online pet supplies shop with accounts, a cart and order processing, organised in six layers. Passwords are hashed with BCrypt and orders use database transactions with rollback.',
    tech: ['Java', 'Servlets', 'JSP', 'JDBC', 'MySQL'],
    color: 'from-electric-blue/20',
    github: 'https://github.com/SNDP420/pet-shop',
  },
  {
    id: 3,
    title: 'NepalMart retail analytics dashboard',
    status: 'Academic project',
    description:
      'A cleaned and modelled retail dataset (star schema) with an interactive dashboard: KPI cards, gauges, drill-through pages, bookmarks and a mobile layout.',
    tech: ['Power BI', 'Power Query', 'DAX'],
    color: 'from-sunset-orange/20',
  },
  {
    id: 4,
    title: 'Library Community Management System',
    status: 'Academic project',
    description:
      'A full set of UML diagrams (use case, activity, sequence and class) modelling the system end to end, with project estimates using COCOMO, CPM and PERT.',
    tech: ['UML', 'System design'],
    color: 'from-cyber-lime/20',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative w-full max-w-7xl mx-auto py-24 px-6">
      <div className="flex flex-col gap-12">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
          Selected <span className="text-white/50">projects.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative glass rounded-3xl p-8 flex flex-col gap-4 overflow-hidden transition-transform duration-300 hover:-translate-y-1"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10 flex flex-col gap-3">
                <p className="text-sm font-mono text-cyber-lime">{project.status}</p>
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="text-white/70 leading-relaxed">{project.description}</p>
                <ul className="flex flex-wrap gap-2 mt-2">
                  {project.tech.map((t) => (
                    <li key={t} className="text-xs font-mono px-3 py-1 rounded-full border border-white/15 text-white/80">
                      {t}
                    </li>
                  ))}
                </ul>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-electric-blue hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    View code on GitHub <ExternalLink size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
