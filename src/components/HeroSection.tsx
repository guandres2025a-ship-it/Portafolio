'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import styles from '@/styles/components/HeroSection.module.css';

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className={styles.hero} ref={ref}>
      <motion.div 
        className={styles.background}
        style={{ y: scrollY * 0.5 }}
      >
        <div className={styles.gradient}></div>
        <div className={styles.texture}></div>
      </motion.div>

      <motion.div
        className={styles.content}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <motion.div variants={itemVariants} className={styles.photoFrame}>
          <div className={styles.frameDecoration}></div>
          <div className={styles.frameInner}>
            <img src="/profile.jpg" alt="Gustavo Barraza" className={styles.profilePhoto} />
          </div>
          <div className={styles.frameDecoration}></div>
        </motion.div>

        <motion.div variants={itemVariants} className={styles.titleWrapper}>
          <h1 className={styles.title}>
            Gustavo Barraza <br />
            <span className={styles.highlight}>Desarrollador Frontend</span>
          </h1>
        </motion.div>

        <motion.p variants={itemVariants} className={styles.subtitle}>
          Creando experiencias web de lujo mediante React, Next.js y TypeScript
        </motion.p>

        <motion.div variants={itemVariants} className={styles.cta}>
          <button className={styles.primaryButton}>Explorar Proyectos</button>
          <button className={styles.secondaryButton}>Contactar</button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className={styles.scroll}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span>Desplaza para descubrir</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5v14m0 0l-7-7m7 7l7-7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
