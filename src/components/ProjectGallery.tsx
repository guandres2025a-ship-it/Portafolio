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
    title: 'Task Management App',
    category: 'Productividad',
    description:
      'Aplicación para gestionar tareas con drag-and-drop, categorías y diferentes vistas de proyectos',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    image: '/projects/taskapp.jpg',
    link: '#',
  },
  {
    id: 3,
    title: 'Blog Personal',
    category: 'Blog & Contenido',
    description:
      'Blog personal con artículos sobre desarrollo frontend, optimizaciones y mejores prácticas',
    technologies: ['Next.js', 'TypeScript', 'MDX'],
    image: '/projects/blog.jpg',
    link: '#',
  },
  {
    id: 4,
    title: 'API REST',
    category: 'Backend',
    description:
      'API RESTful completa con autenticación, validaciones y documentación con Swagger',
    technologies: ['Node.js', 'Express', 'TypeScript', 'MongoDB'],
    image: '/projects/api.jpg',
    link: '#',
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
