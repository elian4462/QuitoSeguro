const RegistrarUsuario = require('../application/RegistrarUsuario');
const IniciarSesion = require('../application/IniciarSesion');
const ListarUsuarios = require('../application/ListarUsuarios');
const EditarUsuario = require('../application/EditarUsuario');
const EliminarUsuario = require('../application/EliminarUsuario');

const UsuarioRepositoryMongo = require('../../../Infrastructure/database/repositories/UsuarioRepositoryMongo');
const validarUsuario = require('../../../validaciones/validarUsuario');

const usuarioRepository = new UsuarioRepositoryMongo();

class UsuarioController {

    async registrar(req, res) {
        try {
            const { error } = validarUsuario(req.body);
            if (error) return res.status(400).json({ mensaje: error });

            const casoUso = new RegistrarUsuario(usuarioRepository);
            const usuario = await casoUso.ejecutar(req.body);

            res.status(201).json({ mensaje: "Usuario registrado", usuario });
        } catch (error) {
            res.status(400).json({ mensaje: error.message });
        }
    }

    async login(req, res) {
        try {
            const { cedula, password } = req.body;
            const casoUso = new IniciarSesion(usuarioRepository);
            const resultado = await casoUso.ejecutar({ cedula, password });

            res.json(resultado);
        } catch (error) {
            res.status(401).json({ mensaje: error.message });
        }
    }

    async listar(req, res) {
        const casoUso = new ListarUsuarios(usuarioRepository);
        res.json(await casoUso.ejecutar());
    }

    async editar(req, res) {
        const casoUso = new EditarUsuario(usuarioRepository);
        res.json(await casoUso.ejecutar(req.params.id, req.body));
    }

    async eliminar(req, res) {
        const casoUso = new EliminarUsuario(usuarioRepository);
        await casoUso.ejecutar(req.params.id);
        res.json({ mensaje: "Usuario eliminado" });
    }
}

module.exports = new UsuarioController();
