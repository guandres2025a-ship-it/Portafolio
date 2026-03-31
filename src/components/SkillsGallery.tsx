'use client';

import { motion } from 'framer-motion';
import styles from '@/styles/components/SkillsGallery.module.css';

interface Skill {
  category: string;
  items: {
    name: string;
    level: 'expert' | 'advanced' | 'intermediate';
  }[];
}

const skills: Skill[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 'expert' },
      { name: 'Next.js', level: 'expert' },
      { name: 'TypeScript', level: 'advanced' },
      { name: 'Tailwind CSS', level: 'expert' },
    ],
  },
  {
    category: 'Animaciones & Interactividad',
    items: [
      { name: 'Framer Motion', level: 'advanced' },
      { name: 'CSS Animations', level: 'advanced' },
      { name: 'Interactive UX', level: 'expert' },
    ],
  },
  {
    category: 'Herramientas & Desarrollo',
    items: [
      { name: 'Git & GitHub', level: 'advanced' },
      { name: 'Responsive Design', level: 'expert' },
      { name: 'Performance Optimization', level: 'intermediate' },
    ],
  },
];

export default function SkillsGallery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'expert':
        return 'var(--color-gold)';
      case 'advanced':
        return 'rgba(212, 175, 55, 0.8)';
      case 'intermediate':
        return 'rgba(212, 175, 55, 0.6)';
      default:
        return 'rgba(212, 175, 55, 0.4)';
    }
  };

  return (
    <section className={styles.skills}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Habilidades Técnicas</h2>
          <p>Herramientas y tecnologías que domino</p>
        </motion.div>

        <motion.div
          className={styles.skillsGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {skills.map((skillsGroup) => (
            <motion.div
              key={skillsGroup.category}
              variants={categoryVariants}
              className={styles.skillCategory}
            >
              <h3 className={styles.categoryTitle}>{skillsGroup.category}</h3>
              <div className={styles.itemsList}>
                {skillsGroup.items.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{ x: 5 }}
                    className={styles.skillItem}
                  >
                    <div className={styles.skillHeader}>
                      <span className={styles.skillName}>{skill.name}</span>
                      <motion.div
                        className={styles.levelBadge}
                        style={{
                          color: getLevelColor(skill.level),
                        }}
                      >
                        {skill.level === 'expert' && '★★★'}
                        {skill.level === 'advanced' && '★★☆'}
                        {skill.level === 'intermediate' && '★☆☆'}
                      </motion.div>
                    </div>
                    <motion.div
                      className={styles.skillBar}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      style={{
                        originX: 0,
                        backgroundColor: getLevelColor(skill.level),
                      }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
