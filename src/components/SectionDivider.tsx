'use client';

import { motion } from 'framer-motion';
import styles from '@/styles/components/SectionDivider.module.css';

interface SectionDividerProps {
  variant?: 'top' | 'bottom' | 'both';
}

export default function SectionDivider({ variant = 'both' }: SectionDividerProps) {
  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: { 
      scaleX: 1,
      transition: { duration: 1 }
    },
  };

  return (
    <div className={styles.divider}>
      {(variant === 'top' || variant === 'both') && (
        <motion.div
          className={styles.topDivider}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={lineVariants}
        >
          <svg viewBox="0 0 1200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Main decorative line */}
            <path
              d="M 0 30 Q 300 10, 600 30 T 1200 30"
              stroke="url(#gradient)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            {/* Accent dots */}
            <circle cx="100" cy="30" r="3" fill="#d4af37" opacity="0.6" />
            <circle cx="250" cy="30" r="2" fill="#d4af37" opacity="0.4" />
            <circle cx="600" cy="30" r="4" fill="#d4af37" opacity="0.8" />
            <circle cx="950" cy="30" r="2" fill="#d4af37" opacity="0.4" />
            <circle cx="1100" cy="30" r="3" fill="#d4af37" opacity="0.6" />
            
            {/* Gradient definition */}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d4af37" stopOpacity="0" />
                <stop offset="30%" stopColor="#d4af37" />
                <stop offset="70%" stopColor="#d4af37" />
                <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      )}

      {(variant === 'bottom' || variant === 'both') && (
        <motion.div
          className={styles.bottomDivider}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={lineVariants}
        >
          <svg viewBox="0 0 1200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M 0 30 Q 300 50, 600 30 T 1200 30"
              stroke="url(#gradient)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="100" cy="30" r="3" fill="#d4af37" opacity="0.6" />
            <circle cx="250" cy="30" r="2" fill="#d4af37" opacity="0.4" />
            <circle cx="600" cy="30" r="4" fill="#d4af37" opacity="0.8" />
            <circle cx="950" cy="30" r="2" fill="#d4af37" opacity="0.4" />
            <circle cx="1100" cy="30" r="3" fill="#d4af37" opacity="0.6" />
            
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d4af37" stopOpacity="0" />
                <stop offset="30%" stopColor="#d4af37" />
                <stop offset="70%" stopColor="#d4af37" />
                <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      )}
    </div>
  );
}
