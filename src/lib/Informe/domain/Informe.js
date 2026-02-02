const Informe = require('../domain/Informe');

class GenerarInforme {

    constructor(informeRepositorio) {
        this.informeRepositorio = informeRepositorio;
    }

    async ejecutar(datos) {

        const informe = new Informe(datos);

        return await this.informeRepositorio.guardar(informe);
    }
}

module.exports = GenerarInforme;


