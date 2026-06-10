import {
    crearColeccion,
    getColeccionesByUsuario,
    getColeccionById,
    getPublicacionesDeColeccion,
    agregarPublicacionAColeccion
} from "../models/colecciones.js";

export async function formCrearColeccion(
    req,
    res
) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    res.render("colecciones/CrearColeccion");
}

export async function saveColeccion(
    req,
    res
) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    const usuarioid =
        req.session.usuario.id;

    await crearColeccion(
        usuarioid,
        req.body.nombre
    );

    res.redirect("/colecciones");
}

export async function getMisColecciones(
    req,
    res
) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    const usuarioid =
        req.session.usuario.id;

    const colecciones =
        await getColeccionesByUsuario(
            usuarioid
        );

    res.render(
        "colecciones/Colecciones",
        { colecciones }
    );
}

export async function getColeccion(
    req,
    res
) {

    const coleccion =
        await getColeccionById(
            req.params.id
        );

    const publicaciones =
        await getPublicacionesDeColeccion(
            req.params.id
        );

    res.render(
        "colecciones/MisColecciones",
        {
            coleccion,
            publicaciones
        }
    );
}

export async function addPublicacion(
    req,
    res
) {

    await agregarPublicacionAColeccion(
        req.body.coleccionid,
        req.body.publicacionid
    );

    res.redirect(
        "/colecciones/" +
        req.body.coleccionid
    );
}