import {
    saveValoracion,
    existeValoracion
} from "../models/valoraciones.js";

export async function postValoracion(
    req,
    res
) {

    console.log("SESSION:");
    console.log(req.session);

    console.log("USUARIO:");
    console.log(req.session.usuario);

    console.log("PARAMS:");
    console.log(req.params);

    const usuarioid =
        req.session.usuario.id;

    const imagenid =
        req.params.id;

    const puntaje =
        req.body.puntaje;

    const yaValoro =
        await existeValoracion(
            usuarioid,
            imagenid
        );

    if (yaValoro) {

        return res.send(
            "Ya valoraste esta imagen"
        );

    }

    await saveValoracion({

        puntaje,
        usuarioid,
        imagenid

    });

    res.redirect("/publicaciones");
}