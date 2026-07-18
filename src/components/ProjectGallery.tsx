'use client';

import { motion } from 'framer-motion';
import styles from '@/styles/components/ProjectGallery.module.css';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  link: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Zona VP',
    category: 'Comunidad Digital',
    description:
      'Plataforma para el grupo de jóvenes de Iglesia Vida Plena Internacional con contenido, eventos y comunidad activa',
    technologies: ['React', 'TypeScript', 'Next.js'],
    image: '/projects/zonavp.jpg',
    link: 'https://zona-vp-olive.vercel.app/',
  },
  {
    id: 2,
title: 'Portafolio Ronal Hernández',
    category: 'Portafolio Personal',
    description:
      'Portafolio personal con proyectos y experiencia muralismo y pintura',
    technologies: ['Next.js', 'TypeScript', 'Framer Motion'],
    image: '/projects/portafolio.jpg',
    link: 'https://ronald-hernandez.vercel.app/',
  },
  {
    id: 3,
    title: 'Inventario',
    category: 'Productividad',
    description:
      'Este es un sistema de gestión de inventarios desarrollado con Laravel 12, diseñado para facilitar el control de productos y categorías de manera eficiente.',
    technologies: ['PHP', 'LARAVEL', 'MongoDb'],
    image: '/projects/inventario.jpg',
    link: '#',
  },
  {
    id: 4,
    title: 'VIHVE+',
    category: 'Fullstack',
    description:
      'VIHVE+ es una aplicacion pensada para personas que viven con VIH, brindando apoyo emocional, recordatorios de medicación, chat comunitario anónimo y estadísticas de adherencia.',
    technologies: ['HTML', 'CSS', 'JavaScript',],
    image: '/projects/api.jpg',
    link: 'https://vivep.vercel.app/#login',
  },
];

export default function ProjectGallery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className={styles.gallery}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Galería de Proyectos</h2>
          <p>Obras maestras del desarrollo frontend</p>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className={styles.card}
              whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(212, 175, 55, 0.3)' }}
            >
              <div className={styles.imageWrapper}>
                <img src={project.image} alt={project.title} className={styles.projectImage} />
                <div className={styles.overlay}>
                  <span className={styles.category}>{project.category}</span>
                </div>
              </div>

              <div className={styles.content}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className={styles.technologies}>
                  {project.technologies.slice(0, 2).map((tech) => (
                    <span key={tech} className={styles.tech}>
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 2 && (
                    <span className={styles.more}>+{project.technologies.length - 2}</span>
                  )}
                </div>

                <button 
                  className={styles.link}
                  onClick={() => window.open(project.link, '_blank')}
                >
                  Ver Proyecto <span>→</span>
                </button>
              </div>

              <div className={styles.border}></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
