import {
    seguirUsuario,
    existeSeguimiento,getSeguidores,getSeguidos
} from "../models/seguidores.js";
import { saveNotificacion } from "../models/notificaciones.js";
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


   

if (publicacion.usuarioid != req.session.usuario.id) {

    await saveNotificacion({
        usuarioid: publicacion.usuarioid,
        mensaje: `${req.session.usuario.nombre} comenzo a seguirte`
    });

}



    res.redirect("/publicaciones");
}
export async function getMisSeguidores(
    req,
    res
) {

    const seguidores =
        await getSeguidores(
            req.session.usuario.id
        );

    res.render(
        "seguidores/misseguidores",
        { seguidores }
    );
}
export async function getMisSeguidos(
    req,
    res
) {

    const seguidos =
        await getSeguidos(
            req.session.usuario.id
        );

    res.render(
        "seguidores/misseguidos",
        { seguidos }
    );
}