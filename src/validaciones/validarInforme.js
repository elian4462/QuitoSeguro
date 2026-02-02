function validarInforme(datos) {

    const { titulo, fechaInicio, fechaFin } = datos;

    if (!titulo) return { error: "El título es obligatorio" };
    if (!fechaInicio) return { error: "Fecha inicio obligatoria" };
    if (!fechaFin) return { error: "Fecha fin obligatoria" };

    return { error: null };
}

module.exports = validarInforme;
