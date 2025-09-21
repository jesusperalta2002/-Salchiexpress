// src/components/HomePage.js
import React from 'react';
import './HomePage.css';
// Importa las imágenes de tus productos, asegúrate de tenerlas en la carpeta components o assets
// import salchipapasImg from './images/salchipapas.jpg'; // Ejemplo

const HomePage = () => {
  return (
    <div className="homepage-container">
      {/* Sección de Bienvenida */}
      <section className="welcome-section content-card">
        <h1>¡BIENVENIDO a SalchiExpress!</h1>
        <p>Disfruta de la mejor comida rápida, salchipapas, hamburguesas y promociones exclusivas. ¡Haz tu pedido ahora!</p>
      </section>

      {/* Sección de Menú */}
      <section className="menu-section">
        <h2>Menú de Productos</h2>
        <div className="product-grid">
          {/* Producto 1 */}
          <div className="product-card">
            <div className="product-image-container">
                {/* <img src={salchipapasImg} alt="Salchipapas" /> */}
                <div className="product-placeholder-img">Salchipapas</div>
            </div>
            <h3>Salchipapas</h3>
            <p>Papas fritas con salchicha, salsas y toppings a tu gusto.</p>
          </div>
          {/* Producto 2 */}
          <div className="product-card">
             <div className="product-image-container">
                <div className="product-placeholder-img">Hot Dog</div>
            </div>
            <h3>Hot Dog</h3>
            <p>Pan artesanal, salchicha prémium y variedad de salsas.</p>
          </div>
          {/* Producto 3 */}
          <div className="product-card">
             <div className="product-image-container">
                <div className="product-placeholder-img">Nuggets</div>
            </div>
            <h3>Nuggets</h3>
            <p>Bocaditos de pollo crujientes, perfectos para compartir.</p>
          </div>
        </div>
      </section>

      {/* Sección Sobre Nosotros */}
      <section className="about-section content-card">
        <h2>Sobre Nosotros</h2>
        <p>En <strong>SalchiExpress</strong> nos apasiona la comida rápida de calidad. Llevamos años sirviendo los mejores sabores, con ingredientes frescos y atención rápida. ¡Gracias por preferirnos!</p>
      </section>

      {/* Sección Contacto */}
      <section className="contact-section">
        <h2>Contacto</h2>
        <form className="contact-form content-card">
          <h3>Contacto</h3>
          <div className="form-group">
            <label htmlFor="nombre">Nombre:</label>
            <input type="text" id="nombre" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" />
          </div>
          <div className="form-group">
            <label htmlFor="mensaje">Mensaje:</label>
            <textarea id="mensaje" rows="4"></textarea>
          </div>
          <button type="submit" className="submit-btn">Enviar</button>
        </form>
      </section>
    </div>
  );
};

export default HomePage;