// Tarea02Backend/app.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mysql = require('mysql2/promise');

dotenv.config();

const app = express();

// Conexión a la base de datos MySQL
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
});

// Middleware para inyectar la conexión en req.db
app.use((req, res, next) => {
  req.db = db;
  next();
});

// middlewares
app.use(cors());
app.use(express.json());

// ruta base
app.get('/', (req, res) => {
  res.send("Servidor Express funcionando 🚀");
});

// importar rutas
const userRoutes = require('./routes/user.routes');
app.use('/api/users', userRoutes);

// Endpoint de prueba de conexión
app.get('/api/db-test', async (req, res) => {
  try {
    const [rows] = await req.db.query('SELECT 1 + 1 AS result');
    res.json({ ok: true, result: rows[0].result });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

module.exports = app;
