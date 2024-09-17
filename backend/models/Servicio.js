const mongoose = require('mongoose');

// Esquema para los servicios
const servicioSchema = new mongoose.Schema({
    nombre: { type: String, required: true, unique: true },
    descripcion: { type: String, default: ''}
});

const Servicio = mongoose.model('Servicio', servicioSchema);

module.exports = Servicio;