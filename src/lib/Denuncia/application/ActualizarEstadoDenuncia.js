class ActualizarEstadoDenuncia {

    constructor(denunciaRepositorio) {
        this.denunciaRepositorio = denunciaRepositorio;
    }

    async ejecutar(idDenuncia, nuevoEstado) {

        if (!['aceptada', 'rechazada'].includes(nuevoEstado)) {
            throw new Error('Estado no válido');
        }

        return await this.denunciaRepositorio.actualizarEstado(
            idDenuncia,
            nuevoEstado
        );
    }
}

module.exports = ActualizarEstadoDenuncia;