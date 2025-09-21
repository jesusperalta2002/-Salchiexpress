// --- CORRECCIÓN: Quitamos BrowserRouter de esta línea de importación ---
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import React, { useState } from 'react';

// --- El resto de tus importaciones se queda igual ---
import Inicio from './components/Inicio.js';
import Registro from './components/Registro.js';
import Contacto from './components/Contacto.js';
import PerfilUsuario from './components/PerfilUsuario.js';
import Login from './components/Login.js';
import './App.css';
import logo from './assets/logo-salchiexpress.png';

function App() {
  // --- Toda tu lógica se queda igual ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = () => {
    const usuarioSimulado = {
      nombre: 'Jesús Peralta',
      email: 'jesus.p@correo.com',
      celular: '3001234567'
    };
    setCurrentUser(usuarioSimulado);
    setIsLoggedIn(true);
  };
  
  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
  };

  return (
    // --- CORRECCIÓN: Eliminamos la etiqueta <BrowserRouter> de aquí ---
    <div className="App">
      <header className="app-header-nav">
        <Link to="/">
          <img src={logo} alt="SalchiExpress Logo" className="header-logo" />
        </Link>
        <nav className="main-nav">
          <Link to="/">Inicio</Link>
          <Link to="/menu">Menú</Link>
          <Link to="/promociones">Promociones</Link>
          <Link to="/sobre-nosotros">Sobre Nosotros</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>
        <div className="header-right">
          <input type="text" placeholder="Buscar..." className="search-bar" />
          {isLoggedIn ? (
            <>
              <Link to="/perfil" className="nav-button">Mi Perfil</Link>
              <Link to="/" onClick={handleLogout} className="nav-button register-button">Cerrar Sesión</Link>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-button login-button">Iniciar sesión</Link>
              <Link to="/registro" className="nav-button register-button">Registrarse</Link>
            </>
          )}
        </div>
      </header>
      
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route 
            path="/perfil" 
            element={isLoggedIn ? <PerfilUsuario usuario={currentUser} /> : <Navigate to="/login" />} 
          />
        </Routes>
      </main>
    </div>
    // --- CORRECCIÓN: Y eliminamos la etiqueta de cierre </BrowserRouter> de aquí ---
  );
}

export default App;