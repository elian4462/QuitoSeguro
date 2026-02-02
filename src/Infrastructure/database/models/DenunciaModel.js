const mongoose = require('mongoose');

const esquemaDenuncia = new mongoose.Schema({
    tipoDelito: {
        type: String,
        required: true
    },
    descripcion: {
        type: String,
        required: true
    },
    fechaHecho: {
        type: Date,
        required: true
    },
    ubicacion: {
        zona: {
            type: String,
            required: true
        },
        direccion: String,
        latitud: {
            type: Number,
            required: true
        },
        longitud: {
            type: Number,
            required: true
        }
    },
    estado: {
        type: String,
        enum: ['pendiente', 'aceptada', 'rechazada'],
        default: 'pendiente'
    },
    fechaRegistro: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Denuncia', esquemaDenuncia);

