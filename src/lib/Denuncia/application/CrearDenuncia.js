const Denuncia = require('../domain/Denuncia');

class CrearDenuncia {

    constructor(denunciaRepositorio) {
        this.denunciaRepositorio = denunciaRepositorio;
    }

    async ejecutar(datos) {
        // 1. Crear entidad de dominio
        const denuncia = new Denuncia(datos);

        // 2. Reglas del dominio (si quieres)
        if (!denuncia.tipoDelito || !denuncia.descripcion) {
            throw new Error('Datos obligatorios faltantes');
        }

        // 3. Persistir
        return await this.denunciaRepositorio.guardar(denuncia);
    }
}

module.exports = CrearDenuncia;
