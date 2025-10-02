import React, { useState, useEffect } from 'react';
import './AdminPanel.css'; // Importaremos un archivo CSS para el estilo del modal

const AdminEmployeePanel = () => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ username: '', email: '', password: '', celular: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- NUEVOS ESTADOS PARA EDITAR ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const getToken = () => JSON.parse(localStorage.getItem('userInfo'))?.token;

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const token = getToken();
      const response = await fetch('/api/admin/users', { headers: { 'Authorization': `Bearer ${token}` } });
      if (!response.ok) throw new Error('No se pudo obtener la lista de usuarios.');
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchUsers();
  }, []);

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    try {
      const token = getToken();
      const response = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(formData)
      });
      if (!response.ok) throw new Error('Error al crear el empleado.');
      setFormData({ username: '', email: '', password: '', celular: '' });
      fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('¿Estás seguro?')) {
      try {
        const token = getToken();
        await fetch(`/api/admin/users/${userId}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        fetchUsers();
      } catch (err) {
        setError(err.message);
      }
    }
  };
  
  const handleToggleBlockUser = async (user) => {
    try {
      const token = getToken();
      await fetch(`/api/admin/users/${user._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ isActive: !user.isActive })
      });
      fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  // --- NUEVAS FUNCIONES PARA EDITAR ---
  const handleEditClick = (user) => {
    setCurrentUser(user); // Guarda los datos del usuario a editar
    setIsModalOpen(true); // Abre el modal
  };

  const handleModalInputChange = (e) => {
    setCurrentUser({ ...currentUser, [e.target.name]: e.target.value });
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      const token = getToken();
      await fetch(`/api/admin/users/${currentUser._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(currentUser) // Envía los datos actualizados
      });
      setIsModalOpen(false); // Cierra el modal
      fetchUsers(); // Actualiza la lista de usuarios
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Cargando usuarios...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div className="container mt-4">
      <h2>Panel de Administración de Empleados</h2>
      
      {/* Formulario para crear empleado */}
      {/* ... (código del formulario sin cambios) ... */}
      
      <h3>Lista de Usuarios</h3>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Usuario</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user._id}>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.isActive ? 'Activo' : 'Bloqueado'}</td>
              <td>
                {/* --- BOTÓN DE EDITAR AÑADIDO --- */}
                <button 
                  className="btn btn-info btn-sm"
                  onClick={() => handleEditClick(user)}>
                  Editar
                </button>
                <button 
                  className={`btn btn-sm ms-2 ${user.isActive ? 'btn-warning' : 'btn-success'}`}
                  onClick={() => handleToggleBlockUser(user)}>
                  {user.isActive ? 'Bloquear' : 'Activar'}
                </button>
                <button 
                  className="btn btn-danger btn-sm ms-2"
                  onClick={() => handleDeleteUser(user._id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* --- MODAL DE EDICIÓN --- */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <h2>Editar Usuario</h2>
            <form onSubmit={handleUpdateUser}>
              <div className="mb-3">
                <label>Nombre de usuario</label>
                <input type="text" name="username" value={currentUser.username} onChange={handleModalInputChange} className="form-control" />
              </div>
              <div className="mb-3">
                <label>Email</label>
                <input type="email" name="email" value={currentUser.email} onChange={handleModalInputChange} className="form-control" />
              </div>
              <div className="mb-3">
                <label>Celular</label>
                <input type="text" name="celular" value={currentUser.celular} onChange={handleModalInputChange} className="form-control" />
              </div>
              <div className="mt-4">
                <button type="submit" className="btn btn-primary">Guardar Cambios</button>
                <button type="button" className="btn btn-secondary ms-2" onClick={() => setIsModalOpen(false)}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEmployeePanel;