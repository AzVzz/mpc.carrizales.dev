const express = require('express');
const router = express.Router();
const Servicio = require('../models/Servicio');

// Ruta para agregar un nuevo servicio
router.post('/agregar-servicio', async (req, res) => {
    const { nombre, descripcion } = req.body;

    try {
        // Crear un nuevo servicio
        const nuevoServicio = new Servicio({ nombre, descripcion });
        await nuevoServicio.save();

        res.status(201).json({ message: 'Servicio agregado con éxito', servicio: nuevoServicio });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'Servicio ya existe' })
        }
        console.error('Error al agregar el servicio:', error);
        res.status(500).json({ message: 'Error en el servidor', error });
    }
});

// Ruta para obtener todos los servicios
router.get('/obtener-servicios', async (req, res) => {
    try {
        const servicios = await Servicio.find(); // Encuentra todos los servicios
        res.json(servicios); // Devuelve los servicios como respuesta
    } catch (error) {
        console.error('Error al obtener los servicios:', error);
        res.status(500).json({ message: 'Error en el servidor' });
    }
});

module.exports = router;
