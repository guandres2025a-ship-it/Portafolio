export default function AboutSection() {
  return (
    <section className="content-section about-section" id="about" aria-labelledby="about-title">
      <div className="section-wrap about-layout">
        <div className="about-label"><span className="eyebrow">Sobre mí</span><span className="about-mark" aria-hidden="true">GB<span>.</span></span></div>
        <div className="about-copy">
          <h2 id="about-title">Construir bien empieza por entender bien.</h2>
          <p>Mi trabajo cruza desarrollo de software, diseño de interfaces y principios de experiencia de usuario. Me interesa resolver problemas con soluciones digitales claras, funcionales y cuidadas; y revisar su calidad como parte del proceso, no como un paso final.</p>
          <p>Mi experiencia previa en otras áreas profesionales me dio una forma estructurada de observar necesidades y contextos. La combino con formación continua en desarrollo y calidad para seguir ampliando lo que puedo aportar a cada producto.</p>
          <div className="about-signature"><span>Desarrollo</span><span>Diseño</span><span>Calidad</span></div>
        </div>
      </div>
    </section>
  );
}