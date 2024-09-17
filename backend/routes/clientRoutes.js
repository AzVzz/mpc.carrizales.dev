const express = require('express')
const Cliente = require('../models/Cliente')

const router = express.Router();

//Ruta para obtener todos los clientes
router.get('/', async (req, res) => {
    try {
        const clientes = await Cliente.find({});
        res.json(clientes);
    } catch (error) {
        res.status(500).json({message: 'Error al obtener los clientes'})
    }
});

// Definir una ruta para obtener un cliente por su username
router.get('/username/:username', async (req, res) => {
    const { username } = req.params;
    try {
        const cliente = await Cliente.findOne({ username: username });
        if (!cliente) {
            return res.status(404).send('Cliente no encontrado');
        }
        res.status(200).json(cliente);
    } catch (error) {
        res.status(500).send('Error al obtener el cliente');
    }
});

// Ruta para eliminar un cliente por su username
router.delete('/username/:username', async (req, res) => {
    const { username } = req.params;
    try {
        const cliente = await Cliente.findOneAndDelete({ username: username });
        if (!cliente) {
            return res.status(404).send('Cliente no encontrado');
        }
        res.status(200).send('Cliente eliminado');
    } catch (error) {
        res.status(500).send('Error al eliminar el cliente');
    }
});

module.exports = router;