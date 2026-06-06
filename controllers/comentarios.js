
import { saveComentario } from "../models/comentarios.js";
import {
    getImagenById
} from "../models/imagenes.js";
import { saveNotificacion } from "../models/notificaciones.js";
import { getPublicacionById } from "../models/publicaciones.js";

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

const publicacion =
    await getPublicacionById(
        imagen.publicacionid
    );
    
if (publicacion.usuarioid != req.session.usuario.id) {

    await saveNotificacion({
        usuarioid: publicacion.usuarioid,
        mensaje: `${req.session.usuario.nombre} comentó tu publicación`
    });

}

res.redirect(
    `/publicaciones/${imagen.publicacionid}`
); 
 



 


}