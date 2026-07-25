import {
    getPublicacionesDenunciadas,
    getPublicacionById,
    deletePublicacion
} from "../models/publicaciones.js";
import { deleteDenunciasByPublicacion } from "../models/denuncia.js";
import { getUsuarioById, sumarPublicacionBajada, desactivarUsuario } from "../models/usuario.js";
import { deleteImagenesByPublicacion } from "../models/imagenes.js";
import { deleteColeccionesPublicacionesByPublicacion } from "../models/colecciones.js";
import { deleteEtiquetasByPublicacion } from "../models/etiquetas.js";
import { deleteComentariosByPublicacion } from "../models/comentarios.js";
import { deleteValoracionesByPublicacion } from "../models/valoraciones.js";

export function esValidador(req, res, next) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }
    if (req.session.usuario.rol !== "validador") {
        req.session.error = "No tenés permisos para acceder a esa página.";
        return res.redirect("/publicaciones");
    }
    next();
}

export async function getValidacion(req, res) {
    try {
        const publicaciones = await getPublicacionesDenunciadas();

        res.render("validacion/lista", { publicaciones });
    } catch (error) {
        console.error(error);
        req.session.error = "Error al cargar las publicaciones denunciadas.";
        res.redirect("/publicaciones");
    }
}

export async function postDesestimar(req, res) {
    try {
        await deleteDenunciasByPublicacion(req.params.id);

        res.redirect("/validacion");
    } catch (error) {
        console.error(error);
        req.session.error = "Error al desestimar la denuncia.";
        res.redirect("/validacion");
    }
}

export async function postBajaPublicacion(req, res) {
    try {
        const publicacion = await getPublicacionById(req.params.id);

        if (!publicacion) {
            req.session.error = "La publicación no existe.";
            return res.redirect("/validacion");
        }

        await sumarPublicacionBajada(publicacion.usuarioid);

        const usuario = await getUsuarioById(publicacion.usuarioid);

        if (usuario.publicacionesbajadas >= 2) {
            await desactivarUsuario(usuario.id);
        }

        await deleteDenunciasByPublicacion(publicacion.id);
        await deleteValoracionesByPublicacion(publicacion.id);
        await deleteComentariosByPublicacion(publicacion.id);
        await deleteImagenesByPublicacion(publicacion.id);
        await deleteEtiquetasByPublicacion(publicacion.id);
        await deleteColeccionesPublicacionesByPublicacion(publicacion.id);
        await deletePublicacion(publicacion.id);

        res.redirect("/validacion");
    } catch (error) {
        console.error(error);
        req.session.error = "Error al dar de baja la publicación.";
        res.redirect("/validacion");
    }
}


