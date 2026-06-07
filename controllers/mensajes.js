import { saveMensaje, getMensajesBetweenUsers } from "../models/mensajes.js";
import { saveNotificacion } from "../models/notificaciones.js";
import { getUsuarioById } from "../models/usuario.js";
import { getImagenById } from "../models/imagenes.js";
import { getPublicacionById } from "../models/publicaciones.js";

// Botón "me interesa"
export async function postMeInteresa(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }
    const imagen = await getImagenById(req.params.id);
    const publicacion = await getPublicacionById(imagen.publicacionid);
    const interesado = req.session.usuario;

    await saveNotificacion({
        usuarioid: publicacion.usuarioid,
        mensaje: `A ${interesado.nombre} ${interesado.apellido} le interesa tu imagen`
    });

    res.redirect(`/mensajes/${publicacion.usuarioid}`);
}

// Ver conversación
export async function getConversacion(req, res) {
    const mensajes = await getMensajesBetweenUsers(
        req.session.usuario.id,
        req.params.id
    );
    const otroUsuario = await getUsuarioById(req.params.id);
    res.render("mensajes/conversacion", {
        mensajes,
        otroUsuario,
        usuarioLogueado: req.session.usuario
    });
}

export async function postMensaje(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }
    await saveMensaje({
        remitenteid: req.session.usuario.id,
        destinatarioid: req.params.id,
        texto: req.body.texto
    });
    res.redirect(`/mensajes/${req.params.id}`);
}