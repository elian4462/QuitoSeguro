const express = require('express');
const router = express.Router();
const DenunciaController = require('../lib/Denuncia/infrastructure/DenunciaController');

router.post('/', (req, res) => DenunciaController.crear(req, res));
router.get('/', (req, res) => DenunciaController.listar(req, res));
router.get('/pendientes', (req, res) => DenunciaController.listarPendientes(req, res));
router.get('/:id', (req, res) => DenunciaController.obtenerPorId(req, res));
router.put('/:id/estado', (req, res) => DenunciaController.actualizarEstado(req, res));

module.exports = router;