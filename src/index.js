import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';

// 1. Importaciones de Toastify
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Importa los estilos CSS de Toastify

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    {/* ENVOLVER APP CON BROWSERROUTER */}
    <BrowserRouter>
      <App />
      
      {/* 2. Configuración de Toastify */}
      <ToastContainer 
        position="top-right" // Posición donde aparecen las notificaciones
        autoClose={5000}    // Duración en milisegundos (5 segundos)
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
