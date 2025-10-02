import React from 'react';
import './Inicio.css';
import logo from '../assets/logo-salchiexpress.png';

function Inicio() {
  return (
    <div className="inicio-container">
      {/* Logo grande centrado como en la barra superior */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: 30, marginBottom: 10 }}>
        <img src={logo} alt="SalchiExpress Logo" style={{ height: 70, width: 'auto', borderRadius: 8, background: '#fff3e0', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }} />
        <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginLeft: 16, letterSpacing: 1 }}>SALCHIEXPRESS</span>
      </div>
      {/* Banner de Bienvenida */}
      <div className="welcome-banner">
        <h1>¡Bienvenido a SalchiExpress!</h1>
        <p>
          Disfruta de la mejor comida rápida, salchipapas, hamburguesas y promociones exclusivas.
          ¡Haz tu pedido ahora!
        </p>
      </div>

      {/* Sección del Menú de Productos */}
      <div className="menu-section">
        <h2>Menú de Productos</h2>
        <div className="menu-grid">
          <div className="producto-card">
            <img src="https://i.imgur.com/Salchipapas.png" alt="Salchipapas" />
            <h3>Salchipapas</h3>
            <p>Papas fritas con salchicha, salsas y toppings a tu gusto.</p>
          </div>
          <div className="producto-card">
            <img src="https://i.imgur.com/Hamburguesa.png" alt="Hamburguesa Clásica" />
            <h3>Hamburguesa Clásica</h3>
            <p>Carne 100% res, pan artesanal y vegetales frescos.</p>
          </div>
          <div className="producto-card">
            <img src="https://i.imgur.com/HotDog.png" alt="Hot Dog" />
            <h3>Hot Dog</h3>
            <p>Pan artesanal, salchicha premium y variedad de salsas.</p>
          </div>
          <div className="producto-card">
            <img src="https://i.imgur.com/Nuggets.png" alt="Nuggets" />
            <h3>Nuggets</h3>
            <p>Bocaditos de pollo crujientes, perfectos para compartir.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Inicio;