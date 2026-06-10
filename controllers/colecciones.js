import {
    crearColeccion,
    getColeccionesByUsuario,
    getColeccionById,
    getPublicacionesDeColeccion,
    agregarPublicacionAColeccion
} from "../models/colecciones.js";

export async function formCrearColeccion(
    req,
    res
) {
    res.render("crearColeccion");
}