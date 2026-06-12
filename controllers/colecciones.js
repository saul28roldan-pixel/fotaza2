import {
    crearColeccion,
    getColeccionesByUsuario,
    getColeccionById,
    getPublicacionesDeColeccion,
    agregarPublicacionAColeccion
} from "../models/colecciones.js";

export async function formCrearColeccion(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    res.render("colecciones/CrearColeccion");
}

export async function saveColeccion(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    try {
        const usuarioid = req.session.usuario.id;

        await crearColeccion(usuarioid, req.body.nombre);

        res.redirect("/colecciones");
    } catch (error) {
        console.error(error);
        req.session.error = "Error al crear la colección. Intentá de nuevo.";
        res.redirect("/colecciones/crear");
    }
}

export async function getMisColecciones(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    try {
        const usuarioid = req.session.usuario.id;

        const colecciones = await getColeccionesByUsuario(usuarioid);

        res.render("colecciones/Colecciones", { colecciones });
    } catch (error) {
        console.error(error);
        req.session.error = "Error al cargar las colecciones.";
        res.redirect("/");
    }
}

export async function getColeccion(req, res) {
    try {
        const coleccion = await getColeccionById(req.params.id);

        if (!coleccion) {
            req.session.error = "La colección no existe.";
            return res.redirect("/colecciones");
        }

        const publicaciones = await getPublicacionesDeColeccion(req.params.id);

        res.render("colecciones/MisColecciones", { coleccion, publicaciones });
    } catch (error) {
        console.error(error);
        req.session.error = "Error al cargar la colección.";
        res.redirect("/colecciones");
    }
}

export async function addPublicacion(req, res) {
    try {
        await agregarPublicacionAColeccion(
            req.body.coleccionid,
            req.body.publicacionid
        );

        res.redirect("/colecciones/" + req.body.coleccionid);
    } catch (error) {
        console.error(error);
        req.session.error = "Error al agregar la publicación a la colección.";
        res.redirect("/colecciones/" + req.body.coleccionid);
    }
}