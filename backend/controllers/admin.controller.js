// backend/controllers/admin.controller.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// @desc    Admin crea un usuario (rol empleado por defecto)
// @route   POST /api/admin/users
exports.createEmployee = async (req, res) => {
  const { username, email, password, celular } = req.body;

  // Hashear la contraseña
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  
  try {
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      celular,
      role: 'employee' // Asignamos el rol de empleado directamente
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear el empleado', error: error.message });
  }
};

// @desc    Admin obtiene todos los usuarios
// @route   GET /api/admin/users
exports.getAllUsers = async (req, res) => {
  const users = await User.find({});
  res.json(users);
};

// @desc    Admin edita o bloquea un usuario
// @route   PUT /api/admin/users/:id
exports.updateUser = async (req, res) => {
  // El body puede incluir username, email, celular, o isActive: false para bloquear
  const { username, email, celular, isActive } = req.body;
  
  try {
    const user = await User.findByIdAndUpdate(req.params.id, 
      { username, email, celular, isActive }, 
      { new: true }
    );
    res.json(user);
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar usuario' });
  }
};

// @desc    Admin elimina un usuario
// @route   DELETE /api/admin/users/:id
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(204).json({ message: 'Usuario eliminado' });
  } catch (error) {
    res.status(400).json({ message: 'Error al eliminar usuario' });
  }
};