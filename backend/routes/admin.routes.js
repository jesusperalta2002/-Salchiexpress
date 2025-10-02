// backend/routes/admin.routes.js
const express = require('express');
const router = express.Router();

const { createEmployee, getAllUsers, updateUser, deleteUser } = require('../controllers/admin.controller');
const { protect } = require('../middlewares/auth.middleware'); // Middleware que verifica el token
const { isAdmin } = require('../middlewares/auth.middleware'); // Middleware que verifica el rol de admin

// Todas las rutas aquí requieren que el usuario esté autenticado Y sea un admin
router.use(protect, isAdmin);

router.route('/users')
  .post(createEmployee) // Crear un nuevo usuario (empleado)
  .get(getAllUsers);     // Obtener lista de todos los usuarios

router.route('/users/:id')
  .put(updateUser)       // Editar o bloquear un usuario por ID
  .delete(deleteUser);    // Eliminar un usuario por ID

module.exports = router;