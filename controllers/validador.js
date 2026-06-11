
import {
    getPublicacionesDenunciadas,
    getPublicacionById,
    deletePublicacion
} from "../models/publicaciones.js";

import {
    deleteDenunciasByPublicacion
} from "../models/denuncia.js";

import {
    getUsuarioById,
    sumarPublicacionBajada,
    desactivarUsuario
} from "../models/usuario.js";


import { deleteImagenesByPublicacion } from "../models/imagenes.js";
import {
    deleteColeccionesPublicacionesByPublicacion
} from "../models/colecciones.js";
import { deleteEtiquetasByPublicacion } from "../models/etiquetas.js";

import {
    deleteComentariosByPublicacion
} from "../models/comentarios.js";

import {
    deleteValoracionesByPublicacion
} from "../models/valoraciones.js";

export async function getValidacion(
    req,
    res
) {

    const publicaciones =
        await getPublicacionesDenunciadas();

    res.render(
        "validacion/lista",
        { publicaciones }
    );

}

export async function postDesestimar(req, res) {

    await deleteDenunciasByPublicacion(  
        req.params.id
    );

    res.redirect("/validacion");
}
export async function postBajaPublicacion(
    req,
    res
) {

    const publicacion =
        await getPublicacionById(
            req.params.id
        );

    await sumarPublicacionBajada(
        publicacion.usuarioid
    );

    const usuario =
        await getUsuarioById(
            publicacion.usuarioid
        );

    if (
        usuario.publicacionesbajadas >= 3
    ) {

        await desactivarUsuario(
            usuario.id
        );

    }

    await deleteDenunciasByPublicacion(
        publicacion.id
    );

    await deleteValoracionesByPublicacion(
        publicacion.id
    );

    await deleteComentariosByPublicacion(
        publicacion.id
    );

    await deleteImagenesByPublicacion(
        publicacion.id
    );
await deleteEtiquetasByPublicacion(
    publicacion.id
);
await deleteColeccionesPublicacionesByPublicacion(
    publicacion.id
);

    await deletePublicacion(
        publicacion.id
    );

    res.redirect(
        "/validacion"
    );

}