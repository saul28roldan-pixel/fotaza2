import {
    saveOnePublicacion,
    getPublicacionById,
    getAllPublicaciones,
    getPublicacionesByUsuario
} from "../models/publicaciones.js";

import {
    getImagenesByPublicacion
} from "../models/imagenes.js";

import {
    getComentariosByImagen
} from "../models/comentarios.js";

export function getNuevaPublicacion(req, res) {

    res.render("publicaciones/nueva");

}

export async function postNuevaPublicacion(req, res) {

    const nuevaPublicacion = {

        titulo: req.body.titulo,
        descripcion: req.body.descripcion,
        usuarioid: req.session.usuario.id

    };

    const publicacion =
        await saveOnePublicacion(nuevaPublicacion);

    res.redirect(`/publicaciones/${publicacion.id}`);

}

export async function getPublicaciones(req, res) {

    const publicaciones =
        await getAllPublicaciones();

    res.render("publicaciones/lista", {
        publicaciones
    });

}


export async function getMisPublicaciones(req, res) {

    console.log("MIS PUBLICACIONES");
    console.log(req.session);
    console.log(req.session.usuario);

    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    const publicaciones =
        await getPublicacionesByUsuario(
            req.session.usuario.id
        );

    res.render("publicaciones/listamia", {
        publicaciones
    });
}

export async function getPublicacion(req, res) {

    const publicacion =
        await getPublicacionById(req.params.id);

    const imagenes =
        await getImagenesByPublicacion(req.params.id);

    for (const imagen of imagenes) {

        imagen.comentarios =
            await getComentariosByImagen(
                imagen.id
            );

    }

    res.render("publicaciones/detalle", {

        publicacion,
        imagenes,
        usuarioLogueado: req.session.usuario

    });

}