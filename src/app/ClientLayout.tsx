'use client';

import { MotionConfig } from 'framer-motion';
import ThemeToggle from '@/components/ThemeToggle';
import SiteNavigation from '@/components/SiteNavigation';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">Saltar al contenido</a>
      <header className="site-header">
        <SiteNavigation />
        <ThemeToggle />
      </header>
      {children}
    </MotionConfig>
  );
}
