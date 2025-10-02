import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/logo-salchiexpress.png';

const Navbar = () => {
  const navigate = useNavigate();
  // Verifica si hay información del usuario en el localStorage para saber si ha iniciado sesión
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
    window.location.reload(); // Recarga la página para actualizar el estado del Navbar
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img src={logo} alt="SalchiExpress Logo" />
          <span>SALCHIEXPRESS</span>
        </Link>

        <nav className="nav-menu">
          <Link to="/" className="nav-item">Inicio</Link>
          <Link to="/menu" className="nav-item">Menú</Link>
          <Link to="/promociones" className="nav-item">Promociones</Link>
          <Link to="/sobre-nosotros" className="nav-item">Sobre Nosotros</Link>
          <Link to="/contacto" className="nav-item">Contacto</Link>
        </nav>

        <div className="nav-right">
          <div className="search-bar">
            <input type="text" placeholder="Buscar..." />
            <button>🔍</button>
          </div>
          
          {userInfo ? (
            // Si el usuario ha iniciado sesión, muestra su nombre y un botón de cerrar sesión
            <div className="user-info">
              <span className="nav-item">Hola, {userInfo.username}</span>
              <button onClick={handleLogout} className="nav-button">Cerrar sesión</button>
            </div>
          ) : (
            // Si no ha iniciado sesión, muestra los botones de Iniciar sesión y Registrarse
            <div className="auth-buttons">
              <Link to="/login" className="nav-button">Iniciar sesión</Link>
              <Link to="/registro" className="nav-button primary">Registrarse</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;