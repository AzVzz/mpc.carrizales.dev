const mongoose = require('mongoose');

// Esquema para los plomeros
const plomeroSchema = new mongoose.Schema({
    name: { type: String, required: true },
    lastName: { type: String, required: true },
    username: { type: String, unique: true },
    password: { type: String },
    phone: { type: String },
    gender: { type: String },
    dateOfBirth: { type: Date, required: true },
    yearsExperience: { type: String },
    postalCode: { type: String },
    state: { type: String },
    city: { type: String },
    placeName: { type: String },
    services: { type: [String] },
    workDays: { type: [String] },
    calification: { type: String, default: 0},
    rol: { type: String, default: 'plomero' },
}, {
    timestamps: true
});

function sumDigits(num) {
    let sum = 0;
    while (num > 0) {
        sum += num % 10;
        num = Math.floor(num / 10);
    }
    return sum > 9 ? sumDigits(sum) : sum;
}

function removeAccents(str) {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

plomeroSchema.pre('save', function(next) {
    if (!this.username) {
        const firstNameInitial = this.name.charAt(0); // Primera letra del nombre
        let lastNameFirstWord = this.lastName.split(' ')[0]; // Primera palabra del apellido
        lastNameFirstWord = removeAccents(lastNameFirstWord); // Eliminar acentos del apellido
        
        const date = new Date(this.dateOfBirth);
        const day = sumDigits(date.getUTCDate());
        const month = sumDigits(date.getUTCMonth() + 1); // Los meses en JS son 0-11
        const year = date.getUTCFullYear();
        const yearFirstHalf = sumDigits(Math.floor(year / 100)); // Suma los primeros dos dígitos del año
        const yearSecondHalf = sumDigits(year % 100); // Suma los últimos dos dígitos del año

        const dayMonthSum = sumDigits(day + month);
        const yearSum = sumDigits(yearFirstHalf + yearSecondHalf);
        
        this.username = `${firstNameInitial}${lastNameFirstWord}${dayMonthSum}${yearSum}`;
    }
    next();
});

const Plomero = mongoose.model('Plomero', plomeroSchema);

module.exports = Plomero;
