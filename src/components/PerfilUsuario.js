import React from 'react';
import './PerfilUsuario.css'; // Crearemos este archivo para los estilos

// Este componente recibe la información del usuario a través de "props"
function PerfilUsuario() {
  // Leer usuario desde localStorage
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  if (!userInfo) {
    return <div>No se ha encontrado información del usuario.</div>;
  }
  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    window.location.href = '/login';
  };
  return (
    <div className="perfil-container">
      <div className="perfil-header">
        <div className="perfil-avatar">
          <span>{userInfo.username ? userInfo.username.charAt(0) : userInfo.nombre.charAt(0)}</span>
        </div>
        <h2>{userInfo.username || userInfo.nombre}</h2>
        <p>{userInfo.email}</p>
        <p><strong>Rol:</strong> {userInfo.role === 'admin' ? 'Administrador' : 'Comprador'}</p>
      </div>
      <div className="perfil-body">
        <h3>Información de la Cuenta</h3>
        <div className="info-item">
          <strong>Nombre Completo:</strong>
          <span>{userInfo.username || userInfo.nombre}</span>
        </div>
        <div className="info-item">
          <strong>Email:</strong>
          <span>{userInfo.email}</span>
        </div>
        <div className="info-item">
          <strong>Celular:</strong>
          <span>{userInfo.celular || '-'}</span>
        </div>
      </div>
      <div className="perfil-footer">
        <button onClick={handleLogout} className="logout-button">Cerrar Sesión</button>
      </div>
    </div>
  );
}

export default PerfilUsuario;