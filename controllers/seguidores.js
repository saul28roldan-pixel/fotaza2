import {
    seguirUsuario,
    existeSeguimiento
} from "../models/seguidores.js";

export async function postSeguirUsuario(
    req,
    res
) {

    const seguidorid =
        req.session.usuario.id;

    const seguidoid =
        req.params.id;

    if (seguidorid == seguidoid) {

        return res.send(
            "No podés seguirte a vos mismo"
        );

    }

    const yaExiste =
        await existeSeguimiento(
            seguidorid,
            seguidoid
        );

    if (yaExiste) {

        return res.send(
            "Ya seguís a este usuario"
        );

    }

    await seguirUsuario(
        seguidorid,
        seguidoid
    );

    res.redirect("/publicaciones");
}