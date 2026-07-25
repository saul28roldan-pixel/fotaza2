import { getNotificaciones, marcarComoLeida } from "../models/notificaciones.js";

export async function getNotificacionesUsuario(req, res) {
   

    try {
        const notificaciones = await getNotificaciones(req.session.usuario.id);

        res.render("notificaciones", { notificaciones });
    } catch (error) {
        console.error(error);
        req.session.error = "Error al cargar las notificaciones.";
        res.redirect("/");
    }
}

export async function postMarcarLeida(req, res) {
   

    try {
        await marcarComoLeida(req.params.id);

        res.redirect("/notificaciones");
    } catch (error) {
        console.error(error);
        req.session.error = "Error al marcar la notificación como leída.";
        res.redirect("/notificaciones");
    }
}