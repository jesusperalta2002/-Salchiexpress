import React from 'react';
import './Inicio.css'; // Reutilizamos estilos de tarjetas y grid

const productos = [
  {
    nombre: 'Salchipapas',
    descripcion: 'Papas fritas con salchicha, salsas y toppings a tu gusto.',
    imagen: 'https://i.imgur.com/Salchipapas.png',
  },
  {
    nombre: 'Hamburguesa Clásica',
    descripcion: 'Carne 100% res, pan artesanal y vegetales frescos.',
    imagen: 'https://i.imgur.com/Hamburguesa.png',
  },
  {
    nombre: 'Hot Dog',
    descripcion: 'Pan artesanal, salchicha premium y variedad de salsas.',
    imagen: 'https://i.imgur.com/HotDog.png',
  },
  {
    nombre: 'Nuggets',
    descripcion: 'Bocaditos de pollo crujientes, perfectos para compartir.',
    imagen: 'https://i.imgur.com/Nuggets.png',
  },
  // Puedes agregar más productos aquí
];

function Menu() {
  return (
    <div className="inicio-container">
      <div className="menu-section">
        <h2>Menú de Productos</h2>
        <div className="menu-grid">
          {productos.map((prod, idx) => (
            <div className="producto-card" key={idx}>
              <img src={prod.imagen} alt={prod.nombre} />
              <h3>{prod.nombre}</h3>
              <p>{prod.descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Menu;
