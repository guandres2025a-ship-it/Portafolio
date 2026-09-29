const timeline = [
  { place: 'Experiencia profesional', title: 'Una perspectiva construida en otras áreas', detail: 'La experiencia previa fuera del desarrollo aporta contexto para analizar problemas y construir soluciones con criterio.' },
  { place: 'Riwi', title: 'Desarrollo de software', detail: 'Formación enfocada en desarrollo de software.' },
  { place: 'SENA', title: 'Formación técnica', detail: 'Formación técnica y aprendizaje relacionado con calidad de software.' },
];

export default function ExperienceSection() {
  return (
    <section className="content-section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="section-wrap">
        <div className="section-heading"><span className="eyebrow">Trayectoria</span><h2 id="experience-title">Aprender, practicar,<br />seguir construyendo.</h2></div>
        <div className="timeline">
          {timeline.map((item, index) => <article className="timeline-item" key={item.place}>
            <span className="timeline-index">0{index + 1}</span><p className="timeline-place">{item.place}</p>
            <div><h3>{item.title}</h3><p>{item.detail}</p></div>
          </article>)}
        </div>
        <p className="quality-note"><span>Calidad de software</span> · Testing funcional · Casos de prueba · ISO/IEC 25010 · ISO/IEC 25000</p>
      </div>
    </section>
  );
}