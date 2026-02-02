const GenerarInforme = require('../application/GenerarInforme');
const InformeRepositoryMongo = require('../../../Infrastructure/database/repositories/InformeRepositoryMongo');
const validarInforme = require('../../../validaciones/validarInforme');

const informeRepository = new InformeRepositoryMongo();

class InformeController {

    async generar(req, res) {
        try {

            const { error } = validarInforme(req.body);

            if (error) {
                return res.status(400).json({ mensaje: error });
            }

            const casoUso = new GenerarInforme(informeRepository);

            const informe = await casoUso.ejecutar(req.body);

            res.status(201).json({
                mensaje: "Informe generado correctamente",
                informe
            });

        } catch (error) {
            res.status(400).json({ mensaje: error.message });
        }
    }
}

module.exports = new InformeController();
