import {
    saveOnePublicacion,
    getPublicacionById,
    getAllPublicaciones,
    getPublicacionesByUsuario,getPublicacionesPublicas
} from "../models/publicaciones.js";
import {
    getCantidadSeguidores,
    getCantidadSeguidos
} from "../models/seguidores.js";
import {
    getImagenesByPublicacion
} from "../models/imagenes.js";

import {
    getComentariosByImagen
} from "../models/comentarios.js";
import {
    getEstadisticasValoracion,
    existeValoracion
} from "../models/valoraciones.js";
export function getNuevaPublicacion(req, res) {
   
    if (!req.session.usuario) {
        return res.redirect("/login");
    }
    res.render("publicaciones/nueva");

}

export async function postNuevaPublicacion(req, res) {
    
    const nuevaPublicacion = {

        titulo: req.body.titulo,
        descripcion: req.body.descripcion,
        usuarioid: req.session.usuario.id

    };

    const publicacion =
        await saveOnePublicacion(nuevaPublicacion);

    res.redirect(`/publicaciones/${publicacion.id}`);

}

export async function getPublicaciones(req, res) {

    const publicaciones =
        await getAllPublicaciones();

      res.render(
        "publicaciones/lista",
        {
            publicaciones,
            usuarioLogueado:
                req.session.usuario
        }
    );

}


export async function getMisPublicaciones(req, res) {

  

    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    const publicaciones =
        await getPublicacionesByUsuario(
            req.session.usuario.id
        );
        const cantidadSeguidores =
    await getCantidadSeguidores(
        req.session.usuario.id
    );

const cantidadSeguidos =
    await getCantidadSeguidos(
        req.session.usuario.id
    );

    res.render("publicaciones/listamia", {
        publicaciones,cantidadSeguidores,cantidadSeguidos
    });
}

export async function getPublicacion(req, res) {

    const publicacion =
        await getPublicacionById(req.params.id);

    const imagenes =
        await getImagenesByPublicacion(req.params.id);

    for (const imagen of imagenes) {

        imagen.comentarios =
            await getComentariosByImagen(
                imagen.id
            );
        imagen.valoraciones = await getEstadisticasValoracion(imagen.id);
       if (req.session.usuario) {
    
    imagen.yaValoro = await existeValoracion(
        req.session.usuario.id,  
        imagen.id                
    );
}

    }

    res.render("publicaciones/detalle", {

        publicacion,
        imagenes,
        usuarioLogueado: req.session.usuario

    });

}
export async function getPublicacionesUsuario(
    req,
    res
) {

    const publicaciones =
        await getPublicacionesByUsuario(
            req.params.id
        );

    res.render(
        "publicaciones/usuario",
        { publicaciones }
    );
}
export async function getContenidoPublico(
    req,
    res
) {

    const publicaciones =
        await getPublicacionesPublicas();

    res.render(
        "publicaciones/publicas",
        { publicaciones }
    );

}