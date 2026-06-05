import { getNotificaciones } from "../models/notificaciones.js";

export async function getNotificacionesUsuario(req, res) {

    const notificaciones =
        await getNotificaciones(req.session.usuario.id);

    res.render("notificaciones", {
        notificaciones
    });
}