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

    const esPeticionAjax = req.headers.accept &&
        req.headers.accept.includes("application/json");

    try {
        const comentario = {
            texto: req.body.texto,
            usuarioid: req.session.usuario.id,
            imagenid: req.params.id
        };

        const comentarioGuardado = await saveComentario(comentario);

        const imagen = await getImagenById(req.params.id);
        const publicacion = await getPublicacionById(imagen.publicacionid);

        if (publicacion.usuarioid != req.session.usuario.id) {
            await saveNotificacion({
                usuarioid: publicacion.usuarioid,
                mensaje: `${req.session.usuario.nombre} comentó tu publicación`
            });
        }

        if (esPeticionAjax) {
            return res.status(201).json({
                comentario: {
                    id: comentarioGuardado.id,
                    texto: comentario.texto,
                    usuarioid: comentario.usuarioid,
                    imagenid: comentario.imagenid,
                    nombre: req.session.usuario.nombre,
                    apellido: req.session.usuario.apellido
                }
            });
        }

        res.redirect(`/publicaciones/${imagen.publicacionid}`);
    } catch (error) {
        console.error(error);

        if (esPeticionAjax) {
            return res.status(500).json({
                error: "Error al publicar el comentario. Intentá de nuevo."
            });
        }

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