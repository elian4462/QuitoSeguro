const Usuario = require('../domain/Usuario');

class RegistrarUsuario {

    constructor(usuarioRepositorio) {
        this.usuarioRepositorio = usuarioRepositorio;
    }

    async ejecutar(datos) {

        const usuario = new Usuario(datos);

        return await this.usuarioRepositorio.guardar(usuario);
    }
}

module.exports = RegistrarUsuario;

