// Tarea02Backend/app.js
const express = require('express');
const cors = require('cors');

const app = express();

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

module.exports = app;
