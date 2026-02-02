const DenunciaModel = require('../models/DenunciaModel');

class DenunciaRepositoryMongo {

    async guardar(denuncia) {
        const registro = new DenunciaModel({
            tipoDelito: denuncia.tipoDelito,
            descripcion: denuncia.descripcion,
            fechaHecho: denuncia.fechaHecho,
            ubicacion: {
                zona: `${denuncia.parroquia} - ${denuncia.barrio}`,
                latitud: denuncia.latitud,
                longitud: denuncia.longitud
            },
            estado: denuncia.estado,
            fechaRegistro: denuncia.fechaRegistro
        });

        return await registro.save();
    }
    
    async obtenerTodas() {
        return await DenunciaModel.find().sort({ fechaRegistro: -1 });
    }

    async actualizarEstado(id, estado) {
        return await DenunciaModel.findByIdAndUpdate(
            id,
            { estado },
            { new: true }
        );
    }

    async obtenerPendientes() {
        return await DenunciaModel
            .find({ estado: 'pendiente' })
            .sort({ fechaRegistro: -1 });
    }

    async obtenerPorId(id) {
        return await DenunciaModel.findById(id);
    }
}

module.exports = DenunciaRepositoryMongo;
