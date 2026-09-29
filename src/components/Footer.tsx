const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="content">
          <h3>Gustavo Barraza</h3>
          <p>Diseño · Desarrollo · Calidad</p>
        </div>
        <div className="links" aria-label="Perfiles y contacto">
          <a className="link" href="https://github.com/GustavoBarraza" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a className="link" href="https://www.linkedin.com/in/gustavo-barraza-estrada/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="link" href="mailto:barrazagustavo439@gmail.com">Email ↗</a>
        </div>
        <div className="bottom"><p>© {currentYear} Gustavo Barraza</p></div>
      </div>
    </footer>
  );
}