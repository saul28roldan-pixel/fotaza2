import { getNotificaciones ,marcarComoLeida} from "../models/notificaciones.js";

export async function getNotificacionesUsuario(req, res) {
    
    if (!req.session.usuario) {
        return res.redirect("/login");
    }
    const notificaciones =
        await getNotificaciones(req.session.usuario.id);

    res.render("notificaciones", {
        notificaciones
    });
}
export async function postMarcarLeida(
    req,
    res
) {

    await marcarComoLeida(
        req.params.id
    );

    res.redirect(
        "/notificaciones"
    );

}