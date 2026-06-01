import {
    saveImagen,
    getImagenesByPublicacion
} from "../models/imagenes.js";




export async function postImagen(req, res) {

    const publicacionid = req.params.id;

    // acá asumimos que ya tenés la ruta lista (después podés meter multer)
    const ruta = req.body.ruta;

    await saveImagen({
        ruta,
        publicacionid
    });

    res.redirect(`/publicaciones/${publicacionid}`);
}

export async function getImagenes(req, res) {

    const publicacionid = req.params.id;

    const imagenes = await getImagenesByPublicacion(publicacionid);

    res.render("imagenes/lista", {
        imagenes,
        publicacionid
    });
}