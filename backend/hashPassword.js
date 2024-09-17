const bcrypt = require('bcryptjs');

// La contraseña que deseas cifrar
const password = 'tuContraseñaSegura';

// Genera el hash
const salt = bcrypt.genSaltSync(10);
const hashedPassword = bcrypt.hashSync(password, salt);

console.log('Contraseña cifrada:', hashedPassword);
