import {
    saveValoracion,
    existeValoracion
} from "../models/valoraciones.js";
import {
    getImagenById
} from "../models/imagenes.js";
export async function postValoracion(
    req,
    res
) {

  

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

    const imagen =
    await getImagenById(
        req.params.id
    );

res.redirect(
    `/publicaciones/${imagen.publicacionid}`
);
}