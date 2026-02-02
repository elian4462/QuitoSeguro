const express = require('express');
const router = express.Router();

const UsuarioController = require('../lib/Usuario/infrastructure/UsuarioController');
const { verificarToken, autorizarRoles } = require('../Infrastructure/seguridad/middlewareAutenticacion');

//  Públicas
router.post('/registro', UsuarioController.registrar);
router.post('/login', UsuarioController.login);

//  Protegidas (requieren token)
router.get('/',
    verificarToken,
    autorizarRoles('administrador'),
    UsuarioController.listar
);

router.put('/:id',
    verificarToken,
    autorizarRoles('administrador'),
    UsuarioController.editar
);

router.delete('/:id',
    verificarToken,
    autorizarRoles('administrador'),
    UsuarioController.eliminar
);

module.exports = router;
