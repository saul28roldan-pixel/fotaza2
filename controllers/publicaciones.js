import { saveOnePublicacion,getAllPublicaciones } from "../models/publicaciones.js";

export function getNuevaPublicacion(req, res) {

    res.render("publicaciones/nueva");

}

export async function postNuevaPublicacion(req, res) {

    const nuevaPublicacion = {

        titulo: req.body.titulo,
        descripcion: req.body.descripcion,

        usuarioid: req.session.usuario.id

    };

    await saveOnePublicacion(nuevaPublicacion);

    res.send("Publicación creada");

}
export async function getPublicaciones(req, res) {

    const publicaciones = await getAllPublicaciones();

    res.render("publicaciones/lista", {
        publicaciones
    });

}