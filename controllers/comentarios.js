import {
    saveComentario,
    getComentariosByImagen
} from "../models/comentarios.js";

// crear comentario
export async function postComentario(req, res) {

    const imagenid = req.params.id;

    const usuarioid = req.session.usuario.id;

    const texto = req.body.texto;

    // guardar en DB
    await saveComentario({
        texto,
        usuarioid,
        imagenid
    });

    // volver a la publicación
    res.redirect(`/publicaciones/${imagenid}`);
}