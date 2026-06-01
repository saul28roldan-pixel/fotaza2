import { saveComentario } from "../models/comentarios.js";

export async function postComentario(req, res) {

    const comentario = {
        texto: req.body.texto,
        usuarioid: req.session.usuario.id,
        imagenid: req.params.id
    };

    await saveComentario(comentario);

    res.redirect("back");
}