import React from 'react';
import './PerfilUsuario.css'; // Crearemos este archivo para los estilos

// Este componente recibe la información del usuario a través de "props"
function PerfilUsuario({ usuario }) {

  // En una app real, si no hay usuario, lo redirigirías al login
  if (!usuario) {
    return <div>No se ha encontrado información del usuario.</div>;
  }
  
  const handleLogout = () => {
    // Aquí iría la lógica para cerrar la sesión real
    alert('Has cerrado la sesión.');
  };

  return (
    <div className="perfil-container">
      <div className="perfil-header">
        <div className="perfil-avatar">
          {/* Muestra la inicial del nombre del usuario */}
          <span>{usuario.nombre.charAt(0)}</span>
        </div>
        <h2>{usuario.nombre}</h2>
        <p>{usuario.email}</p>
      </div>
      <div className="perfil-body">
        <h3>Información de la Cuenta</h3>
        <div className="info-item">
          <strong>Nombre Completo:</strong>
          <span>{usuario.nombre}</span>
        </div>
        <div className="info-item">
          <strong>Email:</strong>
          <span>{usuario.email}</span>
        </div>
        <div className="info-item">
          <strong>Celular:</strong>
          <span>{usuario.celular}</span>
        </div>
      </div>
      <div className="perfil-footer">
        <button onClick={handleLogout} className="logout-button">Cerrar Sesión</button>
      </div>
    </div>
  );
}

export default PerfilUsuario;