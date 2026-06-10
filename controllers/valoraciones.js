import {
    saveValoracion,
    existeValoracion
} from "../models/valoraciones.js";
import {
    getImagenById
} from "../models/imagenes.js";

import { getPublicacionById } from "../models/publicaciones.js";
import { saveNotificacion } from "../models/notificaciones.js";
export async function postValoracion(
    req,
    res
) {

  
 if (!req.session.usuario) {
        return res.redirect("/login");
    }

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
    const publicacion =
    await getPublicacionById(
        imagen.publicacionid
    );

if (publicacion.usuarioid != usuarioid) {

    await saveNotificacion({
        usuarioid: publicacion.usuarioid,
        mensaje: `${req.session.usuario.nombre} valoró tu imagen`
    });

}
res.redirect(
    `/publicaciones/${imagen.publicacionid}`
);
}