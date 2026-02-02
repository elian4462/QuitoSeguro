class EditarUsuario {
    constructor(usuarioRepositorio) {
        this.usuarioRepositorio = usuarioRepositorio;
    }

    async ejecutar(id, datos) {
        return await this.usuarioRepositorio.actualizar(id, datos);
    }
}

module.exports = EditarUsuario;
