const UsuarioModel = require('../models/UsuarioModel');
const bcrypt = require('bcrypt');

class UsuarioRepositoryMongo {

    async guardar(usuario) {
        const existe = await UsuarioModel.findOne({ cedula: usuario.cedula });
        if (existe) {
            throw new Error("La cédula ya está registrada");
        }

        usuario.password = await bcrypt.hash(usuario.password, 10);
        return await new UsuarioModel(usuario).save();
    }

    async buscarPorCedula(cedula) {
        return await UsuarioModel.findOne({ cedula });
    }

    async buscarPorId(id) {
        return await UsuarioModel.findById(id).select('-password');
    }

    async listar() {
        return await UsuarioModel.find().select('-password');
    }

    async actualizar(id, datos) {
        if (datos.password) {
            datos.password = await bcrypt.hash(datos.password, 10);
        }
        return await UsuarioModel.findByIdAndUpdate(id, datos, { new: true }).select('-password');
    }

    async eliminar(id) {
        return await UsuarioModel.findByIdAndDelete(id);
    }
}

module.exports = UsuarioRepositoryMongo;
