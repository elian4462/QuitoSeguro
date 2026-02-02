
class ObtenerDenuncias {

    constructor(denunciaRepositorio) {
        this.denunciaRepositorio = denunciaRepositorio;
    }

    async ejecutar() {
        return await this.denunciaRepositorio.obtenerTodas();
    }
}

module.exports = ObtenerDenuncias;