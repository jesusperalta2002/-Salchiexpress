// backend/middlewares/auth.middleware.js

const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * @desc    Middleware para proteger rutas verificando el token JWT.
 * Si el token es válido, busca al usuario y lo adjunta a req.user.
 */
exports.protect = async (req, res, next) => {
  let token;

  // El token se envía en el encabezado 'Authorization' como 'Bearer <token>'
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // 1. Extraer el token del encabezado
      token = req.headers.authorization.split(' ')[1];

      // 2. Verificar el token con la clave secreta
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 3. Buscar al usuario por el ID del token y adjuntarlo a la petición
      //    (se excluye la contraseña de los datos que se adjuntan)
      req.user = await User.findById(decoded.id).select('-password');

      // Si no se encuentra el usuario o no está activo, denegar acceso
      if (!req.user || !req.user.isActive) {
        return res.status(401).json({ message: 'No autorizado.' });
      }

      next(); // Si todo es correcto, pasa a la siguiente función del flujo
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'No autorizado, el token es inválido.' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'No autorizado, no se encontró un token.' });
  }
};


/**
 * @desc    Middleware para verificar si el usuario tiene rol de 'admin'.
 * Debe usarse siempre DESPUÉS del middleware 'protect'.
 */
exports.isAdmin = (req, res, next) => {
  // 'req.user' es adjuntado por el middleware 'protect' que se ejecuta antes
  if (req.user && req.user.role === 'admin') {
    next(); // Si el rol es 'admin', permite el acceso a la siguiente función
  } else {
    // Si no es admin, envía un error de "Prohibido"
    res.status(403).json({ message: 'Acceso denegado. Se requiere rol de administrador.' });
  }
};