

import { existeDenuncia,saveDenuncia } from "../models/denuncia.js";

import { saveComentario } from "../models/comentarios.js";

export async function postDenuncia(
    req,
    res
) {

    const yaDenuncio =
        await existeDenuncia(
            req.session.usuario.id,
            req.params.id
        );

    if (yaDenuncio) {

        return res.send(
            "Ya denunciaste esta imagen"
        );

    }
await saveDenuncia({
    usuarioid: req.session.usuario.id,
    imagenid: req.params.id,
    motivo: req.body.motivo,
    descripcion: req.body.descripcion
});




res.redirect(
    `/publicaciones/${req.body.publicacionid}`
);
   

}