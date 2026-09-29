import HeroSection from '@/components/HeroSection';
import SkillsGallery from '@/components/SkillsGallery';
import ProjectGallery from '@/components/ProjectGallery';
import AboutSection from '@/components/AboutSection';
import ProductProcess from '@/components/ProductProcess';
import ExperienceSection from '@/components/ExperienceSection';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="page-shell">
      <main id="main-content">
        <HeroSection />
        <ProductProcess />
        <ProjectGallery />
        <SkillsGallery />
        <AboutSection />
        <ExperienceSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
