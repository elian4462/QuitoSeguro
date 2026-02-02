const Informe = require('../domain/Informe');

class GenerarReporteTemporal {

    constructor(denunciaRepository) {
        this.denunciaRepository = denunciaRepository;
    }

    async ejecutar() {

        const datos =
            await this.denunciaRepository.reporteTemporal();

        return new Informe({
            tipo: "reporte_temporal",
            datos
        });
    }
}

module.exports = GenerarReporteTemporal;
