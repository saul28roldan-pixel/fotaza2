import {
    saveImagen,
    getImagenById,getImagenesPublicasByPublicacion,getImagenesByPublicacion
} from "../models/imagenes.js";
import { getPublicacionById } from "../models/publicaciones.js";
import { tieneDenunciasEnPublicacion } from "../models/denuncia.js";
import multer from "multer";

const storage = multer.memoryStorage();

const TIPOS_PERMITIDOS = ["image/jpeg", "image/png"];
const TAMANIO_MAXIMO_MB = 5;

export const upload = multer({
    storage,
    limits: {
        fileSize: TAMANIO_MAXIMO_MB * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (!TIPOS_PERMITIDOS.includes(file.mimetype)) {
            return cb(new Error("TIPO_NO_PERMITIDO"));
        }
        cb(null, true);
    }
});

export function manejarErrorUpload(error, req, res, next) {

    if (!error) {
        return next();
    }

    const publicacionid = req.params.id;

    if (error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE") {
        req.session.error = `La imagen no puede pesar más de ${TAMANIO_MAXIMO_MB}MB.`;
    } else if (error.message === "TIPO_NO_PERMITIDO") {
        req.session.error = "Formato no permitido. Solo se aceptan imágenes JPG, PNG, WEBP o GIF.";
    } else {
        console.error(error);
        req.session.error = "Error al subir la imagen. Intentá de nuevo.";
    }

    res.redirect(`/publicaciones/${publicacionid}`);
}

export async function postImagen(req, res) {

   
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

        await saveImagen({
            nombre: req.file.originalname,
            tipo: req.file.mimetype,
            imagen: req.file.buffer,
            publicacionid,
            copyright: req.body.copyright === "on"
        });

        res.redirect(`/publicaciones/${publicacionid}`);

    } catch (error) {

        console.error(error);

        req.session.error = "Error al subir la imagen. Intentá de nuevo.";

        res.redirect(`/publicaciones/${publicacionid}`);
    }

}
export async function getImagen(req, res) {

    try {

        const id = req.params.id;

        const imagen = await getImagenById(id);

        if (!imagen) {
            return res.status(404).send("Imagen no encontrada");
        }

        res.set("Content-Type", imagen.tipo);

        res.send(imagen.imagen);

    } catch (error) {

        console.error(error);

        res.status(500).send("Error al obtener la imagen");

    }

}
export async function getDetallePublico(req, res) {

    try {

        const publicacion = await getPublicacionById(req.params.id);

        if (!publicacion) {
            req.session.error = "La publicación no existe.";
            return res.redirect("/publico");
        }

        const imagenes = await getImagenesPublicasByPublicacion(req.params.id);

        res.render("publicaciones/detallePublico", {
            publicacion,
            imagenes
        });

    } catch (error) {

        console.error(error);

        req.session.error = "Error al cargar la publicación.";

        res.redirect("/publico");
    }
}