// backend/routes/authRoutes.js
const express = require('express');
const bcrypt = require('bcrypt');
const Cliente = require('../models/Cliente');

const router = express.Router();
const saltRounds = 10;

router.post('/register-cliente', (req, res) => {
  const { username, password, ...otherFields } = req.body;

  bcrypt.hash(password, saltRounds, (err, hash) => {
    if (err) {
      return res.status(500).json({ message: 'Error al cifrar contraseña' });
    }

    const nuevoCliente = new Cliente({
      username,
      password: hash,
      ...otherFields,
    });

    nuevoCliente.save()
      .then(usuario => res.status(201).json({ cliente: usuario }))
      .catch(err => res.status(400).json({ message: 'Error al registrar el cliente', error: err }));
  });
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await Cliente.findOne({ username });

    if (!user) {
      return res.status(401).json({ message: 'Usuario no encontrado' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Contraseña incorrecta' });
    }

    // Si el usuario y contraseña son correctos
    res.json({
      username: user.username,
      rol: user.rol
    });
  } catch (error) {
    console.error('Error en el login:', error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

router.get('/profile/:username', (req, res) => {
    const { username } = req.params;
  
    Cliente.findOne({ username })
      .then(cliente => {
        if (!cliente) {
          return res.status(404).json({ message: 'Usuario no encontrado' });
        }
  
        // Enviar la información del cliente al frontend sin incluir la contraseña
        const { password, ...userData } = cliente.toObject();
        res.json({ user: userData });
      })
      .catch(err => {
        console.error('Error al buscar el perfil del usuario:', err); // Más detalle en el log
        res.status(500).json({ message: 'Error en el servidor' });
  });
});

module.exports = router;
