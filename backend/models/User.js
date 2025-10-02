const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); 

const UserSchema = new mongoose.Schema({
  username: { 
    type: String, 
    required: true, 
    trim: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true, 
    trim: true, 
    lowercase: true 
  },
  password: { 
    type: String, 
    required: true, 
    minlength: 6 
  },
  celular: {
    type: String,
    required: false,
    trim: true
  },
  role: { 
    type: String, 
    enum: ['client', 'admin', 'employee'], 
    default: 'client' 
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

// --- LÓGICA DE CONTRASEÑA AÑADIDA ---

// 1. Middleware que se ejecuta ANTES de guardar un usuario en la BD
UserSchema.pre('save', async function (next) {
  // Si la contraseña no ha sido modificada, no hagas nada
  if (!this.isModified('password')) {
    next();
  }

  // Encripta la contraseña nueva o modificada
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// 2. Método para comparar la contraseña del login con la de la BD
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};


module.exports = mongoose.model('User', UserSchema);