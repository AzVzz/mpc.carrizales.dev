// backend/index.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const connectDB = require('./db');
const authRoutes = require('./routes/authRoutes');
const plumberRoutes = require('./routes/plumberRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const clientRoutes = require('./routes/clientRoutes');

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

//Usar rutas de plomeros
app.use('/api/plomeros', plumberRoutes)

//Usar rutas de servicios
app.use('/api/servicios', serviceRoutes);

//Usar rutas de clientes
app.use('/api/clientes', clientRoutes);

// Conectar a MongoDB
connectDB();

// Rutas
app.use('/api/auth', authRoutes);

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
