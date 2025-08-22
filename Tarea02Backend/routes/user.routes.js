// Tarea02Backend/routes/user.routes.js
const express = require('express');
const router = express.Router();

let users = [
  { id: 1, name: "Ana" },
  { id: 2, name: "Luis" }
];

// GET -> lista todos los usuarios
router.get('/', (req, res) => {
  res.json(users);
});

// POST -> agrega un nuevo usuario
router.post('/', (req, res) => {
  const { name } = req.body;
  const newUser = { id: users.length + 1, name };
  users.push(newUser);
  res.status(201).json(newUser);
});

module.exports = router;
