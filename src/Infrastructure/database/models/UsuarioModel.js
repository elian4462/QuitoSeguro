const mongoose = require('mongoose');

const esquemaUsuario = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    apellido: {
        type: String,
        required: true,
        unique: true
    },
    cedula: {
    type: String,
    required: true,
    unique: true,
    trim: true
    },
    password: {
        type: String,
        required: true
    },
    rol: {
        type: String,
        enum: ['denunciante', 'administrador'],
        required: true
    },
    fechaRegistro: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Usuario', esquemaUsuario);

