class ObtenerDenunciaPorId {

    constructor(denunciaRepositorio) {
        this.denunciaRepositorio = denunciaRepositorio;
    }

    async ejecutar(id) {
        const denuncia = await this.denunciaRepositorio.obtenerPorId(id);
        if (!denuncia) {
            throw new Error('Denuncia no encontrada');
        }
        return denuncia;
    }
}

module.exports = ObtenerDenunciaPorId;