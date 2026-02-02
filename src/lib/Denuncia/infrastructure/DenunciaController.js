const CrearDenuncia = require('../application/CrearDenuncia');
const ObtenerDenuncias = require('../application/ObtenerDenuncias');
const ObtenerDenunciasPendientes = require('../application/ObtenerDenunciasPendientes');
const ObtenerDenunciaPorId = require('../application/ObtenerDenunciaPorId');
const ActualizarEstadoDenuncia = require('../application/ActualizarEstadoDenuncia');
const DenunciaRepositoryMongo = require('../../../Infrastructure/database/repositories/DenunciaRepositoryMongo');
const validarDenuncia = require('../../../validaciones/validarDenuncia');

const denunciaRepository = new DenunciaRepositoryMongo();

class DenunciaController {

    async crear(req, res) {
        try {
            // 1. Validación de entrada
            const { error } = validarDenuncia(req.body);
            if (error) {
                return res.status(400).json({
                    mensaje: error
                });
            }

            // 2. Caso de uso
            const crearDenuncia = new CrearDenuncia(denunciaRepository);

            // 3. Ejecutar caso de uso
            const denuncia = await crearDenuncia.ejecutar({
                tipoDelito: req.body.tipoDelito,
                fechaHecho: req.body.fechaHecho,
                parroquia: req.body.parroquia,
                barrio: req.body.barrio,
                descripcion: req.body.descripcion,
                latitud: req.body.latitud,
                longitud: req.body.longitud,
                usuario: req.usuario?.id || null
            });

            // 4. Respuesta
            return res.status(201).json({
                mensaje: 'Denuncia creada correctamente',
                data: denuncia
            });

        } catch (err) {
            return res.status(500).json({
                mensaje: 'Error al crear la denuncia',
                error: err.message
            });
        }
    }

    async listar(req, res) {
        try {
            const casoUso = new ObtenerDenuncias(denunciaRepository);
            const denuncias = await casoUso.ejecutar();

            res.status(200).json(denuncias);
        } catch (error) {
            res.status(500).json({ mensaje: "Error al obtener denuncias" });
        }
    }

    async actualizarEstado(req, res) {
        try {
            const { id } = req.params;
            const { estado } = req.body;

            const casoUso = new ActualizarEstadoDenuncia(denunciaRepository);

            const denuncia = await casoUso.ejecutar(id, estado);

            res.json({
                mensaje: 'Estado actualizado correctamente',
                denuncia
            });

        } catch (error) {
            res.status(400).json({ mensaje: error.message });
        }
    }

    async listarPendientes(req, res) {
        try {
            const casoUso = new ObtenerDenunciasPendientes(denunciaRepository);
            const denuncias = await casoUso.ejecutar();
            res.status(200).json(denuncias);
        } catch {
            res.status(500).json({ mensaje: "Error al obtener denuncias pendientes" });
        }
    }

  
    async obtenerPorId(req, res) {
        try {
            const casoUso = new ObtenerDenunciaPorId(denunciaRepository);
            const denuncia = await casoUso.ejecutar(req.params.id);
            res.status(200).json(denuncia);
        } catch (error) {
            res.status(404).json({ mensaje: error.message });
        }
    }

}

module.exports = new DenunciaController();
