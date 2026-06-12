import { saveImagen } from "../models/imagenes.js";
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
    if (!req.session.usuario) {
        return res.redirect("/login");
    }

    const publicacionid = req.params.id;

    try {
        if (!req.file) {
            req.session.error = "No se seleccionó ninguna imagen.";
            return res.redirect(`/publicaciones/${publicacionid}`);
        }

        const tieneDenuncias = await tieneDenunciasEnPublicacion(publicacionid);

        if (tieneDenuncias) {
            req.session.error = "La publicación no puede modificarse porque tiene denuncias.";
            return res.redirect(`/publicaciones/${publicacionid}`);
        }

        const ruta = "/imagenes/" + req.file.filename;

        await saveImagen({ ruta, publicacionid });

        res.redirect(`/publicaciones/${publicacionid}`);
    } catch (error) {
        console.error(error);
        req.session.error = "Error al subir la imagen. Intentá de nuevo.";
        res.redirect(`/publicaciones/${publicacionid}`);
    }
}