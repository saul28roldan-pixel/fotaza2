
import {
    saveImagen,
    getImagenesByPublicacion
} from "../models/imagenes.js";
import { tieneDenunciasEnPublicacion } from "../models/denuncia.js";
import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "public/imagenes/");
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname);
        const nombre = Date.now() + ext;
        cb(null, nombre);
    }
});

export const upload = multer({ storage });

export async function postImagen(req, res) {

    const publicacionid = req.params.id;

    const ruta = "/imagenes/" + req.file.filename;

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