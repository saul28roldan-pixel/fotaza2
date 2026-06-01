import { seguir, yaSigue } from "../models/seguidores.js";

export async function postSeguir(req, res) {

    const seguidorId = req.session.usuario.id;
    const seguidoId = req.params.id;

    if (seguidorId == seguidoId) {
        return res.send("No te podés seguir a vos mismo");
    }

    const existe = await yaSigue(seguidorId, seguidoId);

    if (!existe) {
        await seguir(seguidorId, seguidoId);
    }

    res.redirect(`/usuarios/${seguidoId}`);
}