import {
    seguirUsuario,
    existeSeguimiento,
    getSeguidores,
    getSeguidos,
    dejarDeSeguir
} from "../models/seguidores.js";
import { saveNotificacion } from "../models/notificaciones.js";

export async function postDejarDeSeguir(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    try {
        await dejarDeSeguir(req.session.usuario.id, req.params.id);

        res.redirect("/mis-seguidos");
    } catch (error) {
        console.error(error);
        req.session.error = "Error al dejar de seguir al usuario.";
        res.redirect("/mis-seguidos");
    }
}

export async function postSeguirUsuario(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    try {
        const seguidorid = req.session.usuario.id;
        const seguidoid = req.params.id;

        if (seguidorid == seguidoid) {
            req.session.error = "No podés seguirte a vos mismo.";
            return res.redirect(`/publicaciones/${req.body.publicacionid}`);
        }

        const yaExiste = await existeSeguimiento(seguidorid, seguidoid);

        if (yaExiste) {
            req.session.error = "Ya seguís a este usuario.";
            return res.redirect(`/publicaciones/${req.body.publicacionid}`);
        }

        await seguirUsuario(seguidorid, seguidoid);

        await saveNotificacion({
            usuarioid: seguidoid,
            mensaje: `${req.session.usuario.nombre} comenzó a seguirte`
        });

        res.redirect(`/publicaciones/${req.body.publicacionid}`);
    } catch (error) {
        console.error(error);
        req.session.error = "Error al seguir al usuario. Intentá de nuevo.";
        res.redirect(`/publicaciones/${req.body.publicacionid}`);
    }
}

export async function getMisSeguidores(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    try {
        const seguidores = await getSeguidores(req.session.usuario.id);

        res.render("seguidores/misseguidores", { seguidores });
    } catch (error) {
        console.error(error);
        req.session.error = "Error al cargar tus seguidores.";
        res.redirect("/");
    }
}

export async function getMisSeguidos(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    try {
        const seguidos = await getSeguidos(req.session.usuario.id);

        res.render("seguidores/misseguidos", { seguidos });
    } catch (error) {
        console.error(error);
        req.session.error = "Error al cargar tus seguidos.";
        res.redirect("/");
    }
}