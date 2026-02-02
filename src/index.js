const app = require('./app');
const conectar = require('./Infrastructure/database/conexionMongo');

const PUERTO = process.env.PUERTO || 3000;

async function iniciarServidor() {

    await conectar();

    app.listen(PUERTO, () => {
        console.log(`Servidor corriendo en puerto ${PUERTO}`);
    });
}

iniciarServidor();
