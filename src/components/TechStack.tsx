'use client';

import { motion } from 'framer-motion';
import styles from '@/styles/components/TechStack.module.css';

interface Tech {
  name: string;
  icon: string;
  description: string;
}

const technologies: Tech[] = [
  {
    name: 'React',
    icon: '⚛️',
    description: 'Biblioteca de componentes dinámicos y renderizado eficiente',
  },
  {
    name: 'Next.js',
    icon: '▲',
    description: 'Framework robusto con SSR, SSG y optimizaciones automáticas',
  },
  {
    name: 'TypeScript',
    icon: '🔷',
    description: 'Tipado estático para código seguro y mantenible',
  },
  {
    name: 'Tailwind CSS',
    icon: '🎨',
    description: 'Framework CSS utility-first para diseño moderno y rápido',
  },
  {
    name: 'Framer Motion',
    icon: '✨',
    description: 'Librería de animaciones declarativas y fluidas',
  },
  {
    name: 'JavaScript',
    icon: '⚙️',
    description: 'Lenguaje fundamental para desarrollo web interactivo',
  },
];

export default function TechStack() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className={styles.stack}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Stack Tecnológico</h2>
          <p>Herramientas esenciales para crear experiencias web de lujo</p>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              variants={itemVariants}
              className={styles.card}
              whileHover={{ y: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className={styles.iconWrapper}>
                <div className={styles.icon}>{tech.icon}</div>
                <div className={styles.glow}></div>
              </div>

              <h3>{tech.name}</h3>
              <p>{tech.description}</p>

              <div className={styles.border}></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
