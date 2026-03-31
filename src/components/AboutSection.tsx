'use client';

import { motion } from 'framer-motion';
import Counter from '@/components/Counter';
import TextReveal from '@/components/TextReveal';
import styles from '@/styles/components/AboutSection.module.css';

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7 },
    },
  };

  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Sobre Mí</h2>
        </motion.div>

        <div className={styles.content}>
          <motion.div
            className={styles.text}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <TextReveal
              text="Soy desarrollador frontend con conocimientos en el área contable, lo que me permite abordar proyectos desde una perspectiva técnica, estructurada y creativa. Disfruto convertir ideas en experiencias digitales funcionales, atractivas y bien organizadas. Me especializo en React, TypeScript, Next.js y Tailwind CSS, con enfoque en buenas prácticas y desarrollo escalable."
              className={styles.intro}
              delay={0.2}
            />

            <motion.div variants={itemVariants} className={styles.expertise}>
              <h3>Especialidades</h3>
              <ul>
                <li>Frontend Development</li>
                <li>React & Next.js Applications</li>
                <li>Responsive Web Design</li>
                <li>JavaScript & TypeScript Development</li>
                <li>Administrative & Accounting Support</li>
              </ul>
            </motion.div>

            <motion.div variants={itemVariants} className={styles.stats}>
              <div className={styles.stat}>
                <Counter 
                  end={1} 
                  duration={2} 
                  suffix="+"
                  className={styles.number}
                />
                <span className={styles.label}>Años de Experiencia</span>
              </div>
              <div className={styles.stat}>
                <Counter 
                  end={20} 
                  duration={2.5} 
                  suffix="+"
                  className={styles.number}
                />
                <span className={styles.label}>Proyectos Completados</span>
              </div>
              <div className={styles.stat}>
                <Counter 
                  end={100} 
                  duration={2} 
                  suffix="%"
                  className={styles.number}
                />
                <span className={styles.label}>Satisfacción Cliente</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.decorative}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className={styles.ornament}>
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" />
                <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.5" />
                {/* Decorative elements */}
                <path
                  d="M 50 10 Q 60 20 70 25 Q 60 20 50 25 Q 40 20 30 25 Q 40 20 50 10"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
