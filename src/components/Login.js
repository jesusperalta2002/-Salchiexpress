// src/components/Login.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';
import logo from '../assets/logo-salchiexpress.png';

const Login = () => {
  // (Pega aquí toda la lógica del componente Login que te di en la respuesta anterior)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log({ email, password });
    alert("Inicio de sesión exitoso (simulado).");
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <img src={logo} alt="SalchiExpress Logo" className="logo" />
        <h1>Inicio de sesión</h1>
        <p>Inicia sesion con tu cuenta de salchiexpress</p>
        {/* ... (Aquí va todo el HTML/JSX del formulario de login que te di antes) ... */}
        <div className="input-group"><label htmlFor="email">Email</label><input type="email" id="email" placeholder="usuario@tucorreo.com" value={email} onChange={(e) => setEmail(e.target.value)} required/></div>
        <div className="input-group"><label htmlFor="password">Contraseña</label><input type="password" id="password" placeholder="introduce la contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required/></div>
        <button type="submit" className="submit-btn">Iniciar sesion</button>
        <p className="auth-link">¿no tienes cuenta? <Link to="/registro">Registrate</Link></p>
        <p className="auth-link">¿No querías iniciar sesión? <Link to="/">Volver a la pagina principal</Link></p>
      </form>
    </div>
  );
};

export default Login;