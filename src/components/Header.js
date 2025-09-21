// src/components/Header.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logo from './logo-salchiexpress.png';

const Header = () => {
  return (
    <header className="header-container">
      <div className="logo-container">
        <img src={logo} alt="SalchiExpress Logo" className="header-logo" />
        <span className="logo-text">SALCHIEXPRESS</span>
      </div>
      <nav className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/menu">Menú</Link>
        <Link to="/promociones">Promociones</Link>
        <Link to="/nosotros" className="active">Sobre Nosotros</Link>
        <Link to="/contacto">Contacto</Link>
      </nav>
      <div className="header-actions">
        <div className="search-bar">
          <input type="text" placeholder="Buscar..." />
          <button>🔍</button>
        </div>
        <Link to="/login" className="login-btn">Iniciar sesión</Link>
      </div>
    </header>
  );
};

export default Header;