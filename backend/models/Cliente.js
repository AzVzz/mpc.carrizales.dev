// backend/models/Cliente.js
const mongoose = require('mongoose');

const clienteSchema = new mongoose.Schema({
  username: String,
  password: String,
  phone: String,
  postalCode: String,
  placeName: String,
  state: String,
  city: String,
  rol: { type: String, default: 'cliente' },
});

const Cliente = mongoose.model('Cliente', clienteSchema, 'clientes');

module.exports = Cliente;
