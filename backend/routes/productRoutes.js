// backend/routes/productRoutes.js

const express = require('express');
const router = express.Router();
const { getProducts } = require('../controllers/productController');

// Ruta para obtener todos los productos (el menú)
router.route('/').get(getProducts);

module.exports = router;