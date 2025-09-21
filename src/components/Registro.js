// src/components/Registro.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css'; // Importamos los estilos
import logo from '../assets/logo-salchiexpress.png'; // Importamos el logo desde la misma carpeta

const Registro = () => {
  // (Pega aquí toda la lógica del componente Registro que te di en la respuesta anterior)
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [celular, setCelular] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [aceptaTerminos, setAceptaTerminos] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden.");
      return;
    }
    if (!aceptaTerminos) {
      alert("Debes aceptar los términos y condiciones.");
      return;
    }
    console.log({ nombre, email, celular, password });
    alert("¡Registro exitoso! Revisa la consola (F12).");
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <img src={logo} alt="SalchiExpress Logo" className="logo" />
        <h1>Registro</h1>
        <p>Crea tu cuenta en salchiexpress</p>
        {/* ... (Aquí va todo el HTML/JSX del formulario de registro que te di antes) ... */}
        <div className="input-group"><label htmlFor="nombre">Nombre</label><input type="text" id="nombre" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required/></div>
        <div className="input-group"><label htmlFor="email">Email</label><input type="email" id="email" placeholder="usuario@tucorreo.com" value={email} onChange={(e) => setEmail(e.target.value)} required/></div>
        <div className="input-group"><label htmlFor="celular">Celular</label><input type="tel" id="celular" placeholder="Tu celular" value={celular} onChange={(e) => setCelular(e.target.value)} required/></div>
        <div className="input-group"><label htmlFor="password">Contraseña</label><input type="password" id="password" placeholder="Crea una contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required/></div>
        <div className="input-group"><label htmlFor="confirmPassword">Confirmar contraseña</label><input type="password" id="confirmPassword" placeholder="Repite la contraseña" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required/></div>
        <div className="checkbox-group"><input type="checkbox" id="terminos" checked={aceptaTerminos} onChange={(e) => setAceptaTerminos(e.target.checked)} required/><label htmlFor="terminos">He leído y acepto los <a href="#">Términos y Condiciones</a> y la <a href="#">Política de Privacidad</a></label></div>
        <button type="submit" className="submit-btn">Registrarse</button>
        <p className="auth-link">¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link></p>
      </form>
    </div>
  );
};

export default Registro;