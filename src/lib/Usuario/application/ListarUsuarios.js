class ListarUsuarios {
    constructor(usuarioRepositorio) {
        this.usuarioRepositorio = usuarioRepositorio;
    }

    async ejecutar() {
        return await this.usuarioRepositorio.listar();
    }
}

module.exports = ListarUsuarios;