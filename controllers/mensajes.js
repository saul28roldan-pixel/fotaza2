import { saveMensaje, getMensajesBetweenUsers, getConversaciones } from "../models/mensajes.js";
import { saveNotificacion } from "../models/notificaciones.js";
import { getUsuarioById } from "../models/usuario.js";
import { getImagenById } from "../models/imagenes.js";
import { getPublicacionById } from "../models/publicaciones.js";

export async function postMeInteresa(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    try {
        const imagen = await getImagenById(req.params.id);
        const publicacion = await getPublicacionById(imagen.publicacionid);
        const interesado = req.session.usuario;

        await saveNotificacion({
            usuarioid: publicacion.usuarioid,
            mensaje: `A ${interesado.nombre} ${interesado.apellido} le interesa tu imagen`
        });

        res.redirect(`/mensajes/${publicacion.usuarioid}`);
    } catch (error) {
        console.error(error);
        req.session.error = "Error al enviar el interés. Intentá de nuevo.";
        res.redirect("back");
    }
}

export async function getConversacion(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    try {
        const mensajes = await getMensajesBetweenUsers(
            req.session.usuario.id,
            req.params.id
        );
        const otroUsuario = await getUsuarioById(req.params.id);

        if (!otroUsuario) {
            req.session.error = "El usuario no existe.";
            return res.redirect("/mensajes");
        }

        res.render("mensajes/conversacion", {
            mensajes,
            otroUsuario,
            usuarioLogueado: req.session.usuario
        });
    } catch (error) {
        console.error(error);
        req.session.error = "Error al cargar la conversación.";
        res.redirect("/mensajes");
    }
}

export async function postMensaje(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    try {
        await saveMensaje({
            remitenteid: req.session.usuario.id,
            destinatarioid: req.params.id,
            texto: req.body.texto
        });

        res.redirect(`/mensajes/${req.params.id}`);
    } catch (error) {
        console.error(error);
        req.session.error = "Error al enviar el mensaje. Intentá de nuevo.";
        res.redirect(`/mensajes/${req.params.id}`);
    }
}

export async function getBandeja(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    try {
        const conversaciones = await getConversaciones(req.session.usuario.id);

        res.render("mensajes/bandeja", {
            conversaciones,
            usuarioLogueado: req.session.usuario
        });
    } catch (error) {
        console.error(error);
        req.session.error = "Error al cargar los mensajes.";
        res.redirect("/");
    }
}