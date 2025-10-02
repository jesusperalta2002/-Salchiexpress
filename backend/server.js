// 1. Cargar variables de entorno PRIMERO que nada.
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Inicializar Express
const app = express();
const PORT = process.env.PORT || 5000;

// =================================================================
// 2. CONEXIÓN A LA BASE DE DATOS (MongoDB)
// =================================================================
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Conexión exitosa a MongoDB'))
  .catch(err => {
    console.error('❌ Error de conexión a MongoDB.', err.message);
    process.exit(1);
  });

// =================================================================
// 3. MIDDLEWARES
// =================================================================
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));
app.use(express.json());

// =================================================================
// 4. RUTAS
// =================================================================

// Rutas de Autenticación (Registro y Login)
const authRoutes = require('./routes/auth.routes.js'); 
app.use('/api/auth', authRoutes);

// Rutas de Administración (Gestión de Empleados)
const adminRoutes = require('./routes/admin.routes.js'); 
app.use('/api/admin', adminRoutes);

// Rutas de Productos
const productRoutes = require('./routes/productRoutes.js');
app.use('/api/products', productRoutes); 

// Ruta principal para verificar que el servidor está funcionando
app.get('/', (req, res) => {
  res.send('API de SalchiExpress está corriendo!');
});

// =================================================================
// 5. INICIO DEL SERVIDOR
// =================================================================
app.listen(PORT, () => {
  console.log(`🚀 Servidor Express escuchando en el puerto ${PORT}. URL: http://localhost:${PORT}`);
});
