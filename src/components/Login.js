import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css'; // Asegúrate de que tu archivo se llame Login.css con 'L' mayúscula
import logo from '../assets/logo-salchiexpress.png'; 

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); 

    try {
      const { data } = await axios.post('/api/auth/login', { email, password });
      
      localStorage.setItem('userInfo', JSON.stringify(data));
      
      navigate('/menu');
      window.location.reload();

    } catch (err) {
      setError(err.response?.data?.message || 'Error al iniciar sesión. Verifica tus credenciales.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <img src={logo} alt="SalchiExpress Logo" className="login-logo" />
        <h2>Inicio de sesión</h2>
        <p>Inicia sesión con tu cuenta de salchiexpress</p>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="usuario@tucorreo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              placeholder="Introduce la contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="options">
            <a href="/olvide-contrasena">¿Olvidaste tu contraseña?</a>
          </div>
          <button type="submit" className="login-button">Iniciar sesión</button>
        </form>
        
        <div className="social-login">
          <p>Acceso rápido con</p>
          <button className="facebook-button">f</button>
        </div>
        
        <div className="footer-links">
          <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
          <Link to="/">Volver a la página principal</Link>
        </div>
      </div>
    </div>
  );
};

// --- LÍNEA FALTANTE AÑADIDA ---
// Esta línea es necesaria para que otros archivos puedan importar el componente Login
export default Login;