import { saveComentario, deleteComentario } from "../models/comentarios.js";
import { getImagenById } from "../models/imagenes.js";
import { saveNotificacion } from "../models/notificaciones.js";
import { getPublicacionById } from "../models/publicaciones.js";
import {
    saveDenunciaComentario,
    getComentariosDenunciadosByPublicacion,
    deleteDenunciasByComentario
} from "../models/denuncia.js";

export async function postComentario(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    try {
        const comentario = {
            texto: req.body.texto,
            usuarioid: req.session.usuario.id,
            imagenid: req.params.id
        };

        await saveComentario(comentario);

        const imagen = await getImagenById(req.params.id);
        const publicacion = await getPublicacionById(imagen.publicacionid);

        if (publicacion.usuarioid != req.session.usuario.id) {
            await saveNotificacion({
                usuarioid: publicacion.usuarioid,
                mensaje: `${req.session.usuario.nombre} comentó tu publicación`
            });
        }

        res.redirect(`/publicaciones/${imagen.publicacionid}`);
    } catch (error) {
        console.error(error);
        req.session.error = "Error al publicar el comentario. Intentá de nuevo.";
        res.redirect("back");
    }
}

export async function postDenunciaComentario(req, res) {
    try {
        await saveDenunciaComentario({
            usuarioid: req.session.usuario.id,
            comentarioid: req.params.id,
            motivo: req.body.motivo,
            descripcion: req.body.descripcion
        });

        res.redirect(`/publicaciones/${req.body.publicacionid}`);
    } catch (error) {
        console.error(error);
        req.session.error = "Error al enviar la denuncia. Intentá de nuevo.";
        res.redirect(`/publicaciones/${req.body.publicacionid}`);
    }
}

export async function getDenunciasComentarios(req, res) {
    try {
        const comentarios = await getComentariosDenunciadosByPublicacion(req.params.id);

        res.render("publicaciones/denuncias-comentarios", {
            comentarios,
            publicacionid: req.params.id
        });
    } catch (error) {
        console.error(error);
        req.session.error = "Error al cargar las denuncias.";
        res.redirect("/validacion");
    }
}

export async function postBorrarComentario(req, res) {
    try {
        await deleteDenunciasByComentario(req.params.id);
        await deleteComentario(req.params.id);

        res.redirect(`/publicaciones/${req.body.publicacionid}/denuncias-comentarios`);
    } catch (error) {
        console.error(error);
        req.session.error = "Error al borrar el comentario. Intentá de nuevo.";
        res.redirect(`/publicaciones/${req.body.publicacionid}/denuncias-comentarios`);
    }
}