const mongoose = require('mongoose');

async function conectar() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB conectado correctamente");
    } catch (error) {
        console.error("Error conectando a MongoDB:", error);
        process.exit(1);
    }
}

module.exports = conectar;
