const projects = [
  {
    number: '01', title: 'Zona VP', category: 'Comunidad digital',
    description: 'Plataforma para el grupo de jóvenes de Iglesia Vida Plena Internacional, con contenido, eventos y comunidad activa.',
    technologies: ['React', 'TypeScript', 'Next.js'], link: 'https://zona-vp-olive.vercel.app/', linkLabel: 'Visitar proyecto',
  },
  {
    number: '02', title: 'Portafolio Ronal Hernández', category: 'Portafolio personal',
    description: 'Portafolio para presentar proyectos y experiencia en muralismo y pintura.',
    technologies: ['Next.js', 'TypeScript', 'Framer Motion'], link: 'https://ronald-hernandez.vercel.app/', linkLabel: 'Visitar proyecto',
  },
  {
    number: '03', title: 'Inventario', category: 'Gestión',
    description: 'Sistema de gestión de inventarios orientado a facilitar el control de productos y categorías.',
    technologies: ['PHP', 'Laravel 12', 'MongoDB'],
  },
];

export default function ProjectGallery() {
  return (
    <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="section-wrap">
        <div className="section-heading projects-heading">
          <div><span className="eyebrow">Selección de proyectos</span><h2 id="projects-title">Ideas hechas<br />experiencia.</h2></div>
          <p>Una selección de productos y sitios con su propósito, contexto y herramientas.</p>
        </div>

        <article className="featured-project" aria-labelledby="vihve-title">
          <div className="featured-art" aria-hidden="true"><span>V</span><span>+</span><i /></div>
          <div className="featured-copy">
            <p className="project-kicker"><span>Proyecto propio</span><span>Producto digital · Centrado en las personas</span></p>
            <h3 id="vihve-title">VIHVE<span>+</span></h3>
            <p className="featured-description">Un proyecto propio de diseño y desarrollo de producto digital centrado en las personas. El caso de estudio se ampliará a medida que avance el proyecto.</p>
            <div className="project-bottom">
              <ul className="tech-list" aria-label="Tecnologías">{['HTML', 'CSS', 'JavaScript'].map((item) => <li key={item}>{item}</li>)}</ul>
              <a className="project-link" href="https://vivep.vercel.app/#login" target="_blank" rel="noopener noreferrer">Abrir proyecto <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </article>

        <div className="project-list">
          {projects.map((project) => <article className="project-row" key={project.number}>
            <span className="project-number">{project.number}</span>
            <div className="project-title"><p className="project-category">{project.category}</p><h3>{project.title}</h3></div>
            <div className="project-details"><p>{project.description}</p><ul className="tech-list" aria-label={`Tecnologías de ${project.title}`}>{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul></div>
            <div className="project-action">{project.link ? <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">{project.linkLabel} <span aria-hidden="true">↗</span></a> : <span className="project-pending">Enlace por añadir</span>}</div>
          </article>)}
        </div>
        <p className="projects-note">La información se limita a descripciones, tecnologías y enlaces disponibles.</p>
      </div>
    </section>
  );
}