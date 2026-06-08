import {
    saveImagen,
    getImagenesByPublicacion
} from "../models/imagenes.js";
import { tieneDenunciasEnPublicacion } from "../models/denuncia.js";



export async function postImagen(req, res) {

    const publicacionid = req.params.id;

    
    const ruta = req.body.ruta;




   
    const tieneDenuncias =
        await tieneDenunciasEnPublicacion(
            publicacionid
        );

    if (tieneDenuncias) {

        return res.send(
            "La publicación no puede modificarse porque tiene denuncias"
        );

    } 
    await saveImagen({
        ruta,
        publicacionid
    });
    res.redirect(`/publicaciones/${publicacionid}`);
}

