// backend/models/Product.js

const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    default: 0,
  },
  image: {
    type: String,
    required: false, // URL de la imagen del producto
  },
  category: {
    type: String,
    required: true,
    enum: ['Salchipapas', 'Perros Calientes', 'Hamburguesas', 'Bebidas'],
  },
  isAvailable: {
    type: Boolean,
    default: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
