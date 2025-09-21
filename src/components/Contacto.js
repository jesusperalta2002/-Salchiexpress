import React, { useState } from 'react';
import logo from '../assets/logo-salchiexpress.png';// Reutilizamos el logo

function Contacto() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [celular, setCelular] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [aceptaDatos, setAceptaDatos] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const validarCelular = (cel) => {
    // Solo números y mínimo 10 dígitos
    return /^\d{10,}$/.test(cel);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!nombre || !email || !celular || !mensaje) {
      alert('Todos los campos son obligatorios.');
      return;
    }
    if (!validarCelular(celular)) {
      alert('El celular debe tener al menos 10 dígitos y solo números.');
      return;
    }
    if (!aceptaDatos) {
      alert('Debe aceptar el tratamiento de datos según la ley 1581 de 2012.');
      return;
    }
    console.log('Datos de contacto:', { nombre, email, celular, mensaje, aceptaDatos });
    setEnviado(true);
    // Limpiar formulario
    setNombre('');
    setEmail('');
    setCelular('');
    setMensaje('');
    setAceptaDatos(false);
  };

  return (
    <div className="contacto-container">
      <img src={logo} alt="Logo SalchiExpress" className="logo" />
      <h1>Contáctanos</h1>
      <p>¿Tienes dudas o sugerencias? Déjanos un mensaje.</p>

      <form onSubmit={handleSubmit} className="contacto-form">
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          type="text"
          placeholder="Tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="Tu correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="celular">Celular</label>
        <input
          id="celular"
          type="tel"
          placeholder="Tu celular"
          value={celular}
          onChange={(e) => setCelular(e.target.value)}
          required
        />

        <label htmlFor="mensaje">Mensaje</label>
        <textarea
          id="mensaje"
          placeholder="Escribe tu mensaje aquí..."
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          required
        ></textarea>

        <div className="checkbox-group">
          <input
            id="aceptaDatos"
            type="checkbox"
            checked={aceptaDatos}
            onChange={(e) => setAceptaDatos(e.target.checked)}
            required
          />
          <label htmlFor="aceptaDatos">
            Acepto el tratamiento de datos ley 1581 de 2012
          </label>
        </div>

        <button type="submit">Enviar Mensaje</button>
      </form>
      {enviado && (
        <div style={{ color: 'green', marginTop: '1rem', fontWeight: 'bold' }}>
          Su mensaje fue enviado con éxito
        </div>
      )}
    </div>
  );
}

export default Contacto;