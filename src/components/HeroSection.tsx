import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-mark" /> Software Developer · Frontend · UI/UX</p>
          <h1 id="hero-title">Gustavo<br /><span>Barraza</span></h1>
          <p className="hero-description">Diseño y desarrollo experiencias digitales funcionales, intuitivas y visualmente cuidadas.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#projects">Explorar proyectos <span aria-hidden="true">↗</span></Link>
            <Link className="button button-text" href="#contact">Hablemos <span aria-hidden="true">→</span></Link>
          </div>
          <p className="hero-footnote">Frontend · Diseño de interfaces · Calidad de software</p>
        </div>
        <div className="hero-portrait-wrap" aria-label="Retrato de Gustavo Barraza">
          <span className="portrait-index">PORTAFOLIO · PRODUCTOS DIGITALES</span>
          <div className="hero-portrait">
            <Image src="/profile.jpg" alt="Gustavo Barraza" fill priority sizes="(max-width: 760px) 76vw, 36vw" />
          </div>
          <span className="portrait-caption">Pensar · Diseñar · Construir</span>
        </div>
      </div>
      <a className="scroll-cue" href="#process" aria-label="Descubrir el proceso">DESPLAZAR <span aria-hidden="true">↓</span></a>
    </section>
  );
}