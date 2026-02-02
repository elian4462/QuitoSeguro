class EliminarUsuario {
    constructor(usuarioRepositorio) {
        this.usuarioRepositorio = usuarioRepositorio;
    }

    async ejecutar(id) {
        return await this.usuarioRepositorio.eliminar(id);
    }
}

module.exports = EliminarUsuario;