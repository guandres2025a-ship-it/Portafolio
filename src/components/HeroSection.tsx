'use client';

import Image from 'next/image';
import Link from 'next/link';

import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from 'framer-motion';

import {
  ArrowRight,
  ChevronDown,
  Mail,
  Sparkles,
} from 'lucide-react';

import styles from '@/styles/components/HeroSection.module.css';

const containerVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
    },
  },
};

export default function HeroSection() {
  const { scrollY } = useScroll();

  const backgroundY = useTransform(
    scrollY,
    [0, 1200],
    [0, 250]
  );

  const photoY = useTransform(
    scrollY,
    [0, 1200],
    [0, -50]
  );

  return (
    <section
      id="home"
      className={styles.hero}
    >
      {/* Background */}

      <motion.div
        aria-hidden="true"
        className={styles.background}
        style={{
          y: backgroundY,
        }}
      >
        <div className={styles.gradient} />
        <div className={styles.grid} />
        <div className={styles.noise} />

        <div className={styles.blurOne} />
        <div className={styles.blurTwo} />
      </motion.div>

      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* Badge */}

        <motion.div
          variants={itemVariants}
          className={styles.badge}
        >
          <Sparkles size={15} />

          <span>
            Disponible para nuevos proyectos
          </span>
        </motion.div>

        {/* Avatar */}

        <motion.div
          className={styles.avatarWrapper}
          style={{
            y: photoY,
          }}
          variants={itemVariants}
        >
          <div className={styles.avatarGlow} />

          <div className={styles.avatar}>
            <Image
              src="/profile.jpg"
              alt="Fotografía de Gustavo Barraza"
              width={420}
              height={420}
              priority
              className={styles.image}
            />
          </div>
        </motion.div>

        {/* Heading */}

        <motion.div
          variants={itemVariants}
          className={styles.heading}
        >
          <p className={styles.hello}>
            Hola, soy
          </p>

          <h1 className={styles.title}>
            Gustavo Barraza
          </h1>

          <h2 className={styles.role}>
            Creative Developer
          </h2>
        </motion.div>

        {/* Description */}

        <motion.p
          variants={itemVariants}
          className={styles.description}
        >
          Desarrollo experiencias digitales modernas,
          rápidas y elegantes combinando diseño,
          rendimiento y código limpio con tecnologías
          como React, Next.js y TypeScript.
        </motion.p>

                {/* Tech Stack */}

        <motion.ul
          variants={itemVariants}
          className={styles.techStack}
          aria-label="Tecnologías principales"
        >
          {[
            'React',
            'Next.js',
            'TypeScript',
            'Node.js',
            'Tailwind CSS',
          ].map((tech) => (
            <li key={tech} className={styles.techItem}>
              {tech}
            </li>
          ))}
        </motion.ul>

        {/* Buttons */}

        <motion.div
          variants={itemVariants}
          className={styles.actions}
        >
          <Link
            href="#projects"
            className={styles.primaryButton}
          >
            Ver proyectos

            <ArrowRight size={18} />
          </Link>

          <Link
            href="#contact"
            className={styles.secondaryButton}
          >
            <Mail size={18} />

            Hablemos
          </Link>
        </motion.div>

        {/* Scroll Indicator */}

        <motion.div
          className={styles.scroll}
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: 'loop',
          }}
        >
          <span>Desliza para descubrir</span>

          <ChevronDown size={22} />
        </motion.div>
      </motion.div>
    </section>
  );
}