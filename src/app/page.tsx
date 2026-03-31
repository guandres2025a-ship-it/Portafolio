import styles from './page.module.css';
import HeroSection from '@/components/HeroSection';
import SectionDivider from '@/components/SectionDivider';
import TechStack from '@/components/TechStack';
import SkillsGallery from '@/components/SkillsGallery';
import ProjectGallery from '@/components/ProjectGallery';
import AboutSection from '@/components/AboutSection';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <HeroSection />
        <SectionDivider variant="bottom" />
        <TechStack />
        <SectionDivider variant="both" />
        <SkillsGallery />
        <SectionDivider variant="both" />
        <ProjectGallery />
        <SectionDivider variant="both" />
        <AboutSection />
        <SectionDivider variant="both" />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
