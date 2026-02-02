function validarDenuncia(datos) {

    const {
        tipoDelito,
        fechaHecho,
        parroquia,
        barrio,
        descripcion,
        latitud,
        longitud
    } = datos;

    if (!tipoDelito) return { error: "El tipo de delito es obligatorio" };
    if (!fechaHecho) return { error: "La fecha es obligatoria" };
    if (!parroquia) return { error: "La parroquia es obligatoria" };
    if (!barrio) return { error: "El barrio es obligatorio" };
    if (!descripcion) return { error: "La descripción es obligatoria" };
    if (!latitud || !longitud) return { error: "Debe seleccionar ubicación en el mapa" };

    return { error: null };
}

module.exports = validarDenuncia;
