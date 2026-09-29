'use client';

import { useState } from 'react';

const links = [
  ['Inicio', '#home'], ['Sobre mí', '#about'], ['Skills', '#skills'],
  ['Proyectos', '#projects'], ['Experiencia', '#experience'], ['Contacto', '#contact'],
];

export default function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navigation" aria-label="Navegación principal">
      <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)} aria-label="Gustavo Barraza, inicio">GB<span>.</span></a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-links" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMenuOpen((open) => !open)}>
        <span /><span />
      </button>
      <ul id="primary-links" className={`nav-links${menuOpen ? ' is-open' : ''}`}>
        {links.map(([label, href]) => <li key={href}><a href={href} onClick={() => setMenuOpen(false)}>{label}</a></li>)}
      </ul>
    </nav>
  );
}