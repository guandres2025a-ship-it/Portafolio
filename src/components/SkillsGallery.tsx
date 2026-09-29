const groups = [
  { id: '01', name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] },
  { id: '02', name: 'Backend', items: ['PHP', 'Laravel', 'Node.js', 'Python', 'MongoDB', 'MySQL'] },
  { id: '03', name: 'UI/UX', items: ['Diseño de interfaces', 'Diseño responsive', 'Arquitectura de información', 'Sistemas de componentes', 'Experiencia de usuario'] },
  { id: '04', name: 'QA / Calidad', items: ['Testing funcional', 'Casos de prueba', 'Reportes de errores', 'Calidad de software', 'ISO/IEC 25010', 'ISO/IEC 25000'] },
];

export default function SkillsGallery() {
  return (
    <section className="content-section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="section-wrap">
        <div className="section-heading skills-heading">
          <div><span className="eyebrow">Herramientas y práctica</span><h2 id="skills-title">Un perfil que conecta<br />disciplinas.</h2></div>
          <p>Un repertorio para pensar, construir y revisar productos digitales con atención al detalle.</p>
        </div>
        <div className="skill-groups">
          {groups.map((group) => <article className="skill-group" key={group.id}>
            <span className="skill-index">{group.id}</span><h3>{group.name}</h3>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>)}
        </div>
      </div>
    </section>
  );
}