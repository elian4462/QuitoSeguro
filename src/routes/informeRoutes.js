const express = require('express');
const router = express.Router();

const InformeController = require('../lib/Informe/infrastructure/InformeController');

router.post('/', (req, res) => InformeController.generar(req, res));

module.exports = router;
