const express = require('express');
const router = express.Router();

// las  funciones de registro y login están en 'admin.controller.js'

const { registerUser, loginUser } = require('../controllers/auth.controller.js'); // Asegúrate que estas funciones existan

// @ruta   POST /api/auth/register
// @desc   Registrar un nuevo usuario (cliente)
router.post('/register', registerUser);

// @ruta   POST /api/auth/login
// @desc   Iniciar sesión
router.post('/login', loginUser);

module.exports = router;
