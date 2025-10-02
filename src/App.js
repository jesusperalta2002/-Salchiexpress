import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Importar componentes de la aplicación
import Navbar from './components/Navbar';
import Registro from './components/Registro';
import Login from './components/Login'; // CORRECCIÓN: 'Login' ahora empieza con mayúscula
import Menu from './components/Menu';
import Inicio from './components/Inicio';
import Contacto from './components/Contacto';
import PerfilUsuario from './components/PerfilUsuario';
import AdminEmployeePanel from './components/AdminEmployeePanel';


// Componente para proteger rutas de usuario autenticado
const ProtectedRoute = ({ children }) => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Componente para proteger rutas solo para admin
const AdminRoute = ({ children }) => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  // Verifica que el usuario exista y que su rol sea 'admin'
  if (!userInfo || userInfo.role !== 'admin') {
    // Si no es admin, lo redirige a la página de inicio
    return <Navigate to="/" replace />;
  }
  return children;
};

const App = () => {
  return (
    <div className="App">
      <Navbar /> 

      <main className="pt-4">
        <Routes>
          {/* 1. Rutas Públicas */}
          <Route path="/" element={<Inicio />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contacto" element={<Contacto />} />
          
          {/* 2. Rutas Protegidas (Requieren sesión activa) */}
          <Route 
            path="/menu" 
            element={
              <ProtectedRoute>
                <Menu />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/perfil" 
            element={
              <ProtectedRoute>
                <PerfilUsuario />
              </ProtectedRoute>
            } 
          />

          {/* --- RUTA DE ADMINISTRADOR AÑADIDA --- */}
          {/* Esta ruta solo será accesible para usuarios con rol 'admin' */}
          <Route
            path="/admin/empleados"
            element={
              <AdminRoute>
                <AdminEmployeePanel />
              </AdminRoute>
            }
          />
          
          {/* Puedes añadir más rutas públicas/protegidas aquí */}
          <Route path="/promociones" element={<Inicio />} />
          <Route path="/sobre-nosotros" element={<Inicio />} />
          
        </Routes>
      </main>
    </div>
  );
};

export default App;