class Denuncia {

    constructor({
        tipoDelito,
        fechaHecho,
        parroquia,
        barrio,
        descripcion,
        latitud,
        longitud,
        usuario
    }) {
        this.tipoDelito = tipoDelito;
        this.fechaHecho = new Date(fechaHecho);
        this.parroquia = parroquia;
        this.barrio = barrio;
        this.descripcion = descripcion;
        this.latitud = latitud;
        this.longitud = longitud;
        this.usuario = usuario;

        this.estado = 'pendiente';
        this.fechaRegistro = new Date();
    }

    validar() {
        this.estado = 'validada';
    }

    rechazar() {
        this.estado = 'rechazada';
    }
}

module.exports = Denuncia;
