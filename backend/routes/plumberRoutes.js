const express = require('express');
const router = express.Router();
const Plomero = require('../models/Plomero');

router.get('/', async (req, res) => {
  try {
    const plomeros = await Plomero.find();
    res.status(200).json(plomeros);
  } catch (error) {
    console.error('Error al obtener plomeros:', error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

router.get('/:name', async (req, res) => {
  try {
    const name = req.params.name;
    const plomero = await Plomero.findOne({ name: name });
    
    if (!plomero) {
      return res.status(404).json({ message: 'Plomero no encontrado' });
    }
    
    res.status(200).json(plomero);
  } catch (error) {
    console.error('Error al obtener el plomero:', error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

// Ruta para crear un nuevo plomero
router.post('/', async (req, res) => {
  try {
    const plomero = new Plomero(req.body);
    await plomero.save();
    res.status(201).json({ message: 'Plomero agregado con éxito', plomero });
  } catch (error) {
    console.error('Error al agregar plomero:', error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

module.exports = router;
