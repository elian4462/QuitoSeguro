class Usuario {

    constructor({ nombre, apellido, cedula, password, rol }) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.cedula = cedula;
        this.password = password;
        this.rol = rol ? rol : "ciudadano";
        this.fechaRegistro = new Date();
        this.activo = true;
    }
}

module.exports = Usuario;
