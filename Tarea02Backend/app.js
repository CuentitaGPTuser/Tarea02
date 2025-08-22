// Tarea02Backend/app.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const mysql = require('mysql2/promise');

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// Configuración de la conexión a la base de datos
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
});

// Probar la conexión al iniciar el servidor
(async () => {
  try {
    const connection = await db.getConnection();
    await connection.ping();
    console.log('Conexión a Aurora MySQL exitosa!');
    connection.release();
  } catch (error) {
    console.error('Error al conectar con Aurora MySQL:', error.message);
  }
})();

app.set('db', db);

// ruta base
app.get('/', (req, res) => {
  res.send("Servidor Express funcionando 🚀");
});

// importar rutas
const userRoutes = require('./routes/user.routes');
app.use('/api/users', userRoutes);

module.exports = app;
