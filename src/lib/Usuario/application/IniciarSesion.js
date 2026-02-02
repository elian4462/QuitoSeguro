const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

class IniciarSesion {

    constructor(usuarioRepositorio) {
        this.usuarioRepositorio = usuarioRepositorio;
    }

    async ejecutar({ cedula, password }) {

        const usuario = await this.usuarioRepositorio.buscarPorCedula(cedula);

        if (!usuario) {
            throw new Error("Credenciales inválidas");
        }

        const passwordValido = await bcrypt.compare(password, usuario.password);

        if (!passwordValido) {
            throw new Error("Credenciales inválidas");
        }

        const token = jwt.sign(
            {
                id: usuario._id,
                rol: usuario.rol
            },
            process.env.JWT_SECRETO,
            { expiresIn: '8h' }
        );

        return { token };
    }
}

module.exports = IniciarSesion;

