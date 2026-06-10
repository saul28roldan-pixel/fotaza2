import {
    saveOnePublicacion,
    getPublicacionById,
    getAllPublicaciones,
    getPublicacionesByUsuario,getPublicacionesPublicas,buscarPublicaciones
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
import {
    getAllEtiquetas,
    saveEtiquetaPublicacion
} from "../models/etiquetas.js";
import {
    getColeccionesByUsuario
} from "../models/colecciones.js";

export async function getNuevaPublicacion(req, res) {
   
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

 const etiquetas = await getAllEtiquetas();
    res.render("publicaciones/nueva", { etiquetas });

 

}

export async function postNuevaPublicacion(req, res) {
    
    const nuevaPublicacion = {

        titulo: req.body.titulo,
        descripcion: req.body.descripcion,
        usuarioid: req.session.usuario.id

    };

    const publicacion =
        await saveOnePublicacion(nuevaPublicacion);

const etiquetas = req.body.etiquetas;
    if (etiquetas) {
        const lista = Array.isArray(etiquetas) ? etiquetas : [etiquetas];
        for (const etiquetaid of lista) {
            await saveEtiquetaPublicacion(publicacion.id, etiquetaid);
        }
    }



    res.redirect(`/publicaciones/${publicacion.id}`);

}

export async function getPublicaciones(req, res) {

    const publicaciones = await getAllPublicaciones();

    let colecciones = [];
    if (req.session.usuario) {
        colecciones = await getColeccionesByUsuario(
            req.session.usuario.id
        );
    }

    res.render(
        "publicaciones/lista",
        {
            publicaciones,
            usuarioLogueado: req.session.usuario,
            colecciones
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
export async function getBuscador(req, res) {

    const titulo = req.query.titulo;
    const autor = req.query.autor;
    const etiqueta = req.query.etiqueta;

    let publicaciones = [];

    if (titulo || autor || etiqueta) {
        publicaciones = await buscarPublicaciones(titulo, autor, etiqueta);
    }

    const etiquetas = await getAllEtiquetas();

    res.render("publicaciones/buscador", {
        publicaciones,
        etiquetas,
        usuarioLogueado: req.session.usuario
    });
}