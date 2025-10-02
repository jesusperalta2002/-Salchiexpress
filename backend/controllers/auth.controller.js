const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

/**
 * @desc    Registrar un nuevo usuario (cliente por defecto)
 * @route   POST /api/auth/register
 */
const registerUser = async (req, res) => {
  const { username, email, password, celular } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'El usuario ya existe' });
    }

    // El hash de la contraseña se hace automáticamente en el modelo User.js
    const user = await User.create({
      username,
      email,
      password,
      celular,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
    } else {
      res.status(400).json({ message: 'Datos de usuario inválidos' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message });
  }
};

/**
 * @desc    Autenticar (iniciar sesión) un usuario con depuración
 * @route   POST /api/auth/login
 */
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    console.log('--- Nuevo Intento de Login ---');
    console.log('Email recibido del frontend:', email);

    // Verificar si el usuario existe
    const user = await User.findOne({ email });

    if (!user) {
      console.log('Resultado: Usuario NO encontrado en la base de datos.');
      return res.status(401).json({ message: 'Email o contraseña inválidos' });
    }
    
    console.log('Resultado: Usuario encontrado:', user.username);
    console.log('Contraseña guardada (encriptada):', user.password);

    // Comparar la contraseña enviada con la guardada en la BD
    const passwordMatches = await user.matchPassword(password);
    
    console.log('¿Las contraseñas coinciden?:', passwordMatches); // ESTA LÍNEA ES LA MÁS IMPORTANTE

    if (passwordMatches) {
      if (!user.isActive) {
        console.log('Resultado: La cuenta está bloqueada.');
        return res.status(403).json({ message: 'Esta cuenta ha sido bloqueada.' });
      }

      console.log('Resultado: ¡Login Exitoso!');
      res.json({
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
    } else {
      console.log('Resultado: Las contraseñas NO coinciden.');
      res.status(401).json({ message: 'Email o contraseña inválidos' });
    }
  } catch (error) {
    console.error('Error general en la función de login:', error);
    res.status(500).json({ message: 'Error del servidor', error: error.message });
  }
};

// Función para generar un token JWT
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// Exportar las funciones para que las rutas puedan usarlas
module.exports = {
  registerUser,
  loginUser,
};c