
import { saveComentario } from "../models/comentarios.js";
import {
    getImagenById
} from "../models/imagenes.js";
export async function postComentario(req, res) {

    if (!req.session.usuario) {
        return res.send("No hay usuario logueado");
    }

    const comentario = {
        texto: req.body.texto,
        usuarioid: req.session.usuario.id,
        imagenid: req.params.id
    };

    await saveComentario(comentario);

   const imagen =
    await getImagenById(
        req.params.id
    );

res.redirect(
    `/publicaciones/${imagen.publicacionid}`
); 
 



 


}