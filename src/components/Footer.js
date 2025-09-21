// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <nav className="footer-links">
        <Link to="/">Inicio</Link>
        <Link to="/menu">Menú</Link>
        <Link to="/promociones">Promociones</Link>
        <Link to="/nosotros">Sobre Nosotros</Link>
        <Link to="/contacto">Contacto</Link>
      </nav>
      <p>© 2025 SalchiExpress. Todos los derechos reservados.</p>
    </footer>
  );
};

export default Footer;