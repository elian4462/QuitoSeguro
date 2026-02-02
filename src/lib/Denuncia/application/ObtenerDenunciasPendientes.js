class ObtenerDenunciasPendientes {

    constructor(denunciaRepositorio) {
        this.denunciaRepositorio = denunciaRepositorio;
    }

    async ejecutar() {
        return await this.denunciaRepositorio.obtenerPendientes();
    }
}

module.exports = ObtenerDenunciasPendientes;