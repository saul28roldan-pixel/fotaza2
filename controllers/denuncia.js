import { existeDenuncia, saveDenuncia } from "../models/denuncia.js";

export async function postDenuncia(req, res) {
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    try {
        const yaDenuncio = await existeDenuncia(
            req.session.usuario.id,
            req.params.id
        );

        if (yaDenuncio) {
            req.session.error = "Ya denunciaste esta imagen.";
            return res.redirect(`/publicaciones/${req.body.publicacionid}`);
        }

        await saveDenuncia({
            usuarioid: req.session.usuario.id,
            imagenid: req.params.id,
            motivo: req.body.motivo,
            descripcion: req.body.descripcion
        });

        res.redirect(`/publicaciones/${req.body.publicacionid}`);
    } catch (error) {
        console.error(error);
        req.session.error = "Error al enviar la denuncia. Intentá de nuevo.";
        res.redirect(`/publicaciones/${req.body.publicacionid}`);
    }
}