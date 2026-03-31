'use client';

import { motion } from 'framer-motion';
import styles from '@/styles/components/Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <footer className={styles.footer}>
      <motion.div
        className={styles.container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.1 }}
      >
        <motion.div variants={itemVariants} className={styles.content}>
          <h3>Iniciemos un Proyecto Juntos</h3>
          <p>Contáctame para transformar tu visión en realidad</p>
        </motion.div>

        <motion.div variants={itemVariants} className={styles.links}>
          <a
            href="https://github.com/GustavoBarraza"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/gustavo-barraza-estrada/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            LinkedIn
          </a>
          <a
            href="mailto:barrazagustavo439@gmail.com"
            className={styles.link}
          >
            Email
          </a>
        </motion.div>

        <motion.div variants={itemVariants} className={styles.bottom}>
          <p>&copy; {currentYear} Gustavo Barraza. Todos los derechos reservados.</p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
