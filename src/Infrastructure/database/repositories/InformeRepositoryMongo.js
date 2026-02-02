const InformeModel = require('../models/InformeModel');

class InformeRepositoryMongo {

    async guardar(informe) {
        const nuevoInforme = new InformeModel(informe);
        return await nuevoInforme.save();
    }

    async listarTodos() {
        return await InformeModel.find();
    }
}

module.exports = InformeRepositoryMongo;
