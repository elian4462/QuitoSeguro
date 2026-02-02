const validator = require('validator');

function validarUsuario(datos) {

    const { nombre, apellido, cedula, password } = datos;

    if (!nombre || validator.isEmpty(nombre.trim())) {
        return { error: "El nombre es obligatorio" };
    }

    if (!apellido || validator.isEmpty(apellido.trim())) {
        return { error: "El apellido es obligatorio" };
    }

    if (!cedula || !validator.isNumeric(cedula) || !validator.isLength(cedula, { min: 10, max: 10 })) {
        return { error: "La cédula debe tener 10 dígitos numéricos" };
    }

    if (!password || !validator.isLength(password, { min: 6 })) {
        return { error: "La contraseña debe tener al menos 6 caracteres" };
    }

    return { error: null };
}

module.exports = validarUsuario;
