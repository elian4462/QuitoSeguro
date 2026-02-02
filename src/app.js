require('dotenv').config();

const express = require('express');
const cors = require('cors');

const usuarioRoutes = require('./routes/usuarioRoutes');
const denunciaRoutes = require('./routes/denunciaRoutes');
const informeRoutes = require('./routes/informeRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/denuncias', denunciaRoutes);
app.use('/api/informes', informeRoutes);

// Ruta base de prueba
app.get('/', (req, res) => {
    res.json({ mensaje: 'API QuitoSeguro funcionando correctamente' });
});

module.exports = app;

