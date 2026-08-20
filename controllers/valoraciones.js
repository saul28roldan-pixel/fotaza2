import { saveValoracion, existeValoracion, getEstadisticasValoracion } from "../models/valoraciones.js";
import { getImagenById } from "../models/imagenes.js";
import { getPublicacionById } from "../models/publicaciones.js";
import { saveNotificacion } from "../models/notificaciones.js";
import { ordenarValoraciones } from "../models/valoraciones.js";
export async function postValoracion(req, res) {

    const esPeticionAjax = req.headers.accept &&
        req.headers.accept.includes("application/json");

    try {
        const usuarioid = req.session.usuario.id;
        const imagenid = req.params.id;
        const puntaje =  Number(req.body.puntaje);

        const yaValoro = await existeValoracion(usuarioid, imagenid);

        if (yaValoro) {
            if (esPeticionAjax) {
                return res.status(400).json({
                    error: "Ya valoraste esta imagen."
                });
            }
            req.session.error = "Ya valoraste esta imagen.";
            const imagen = await getImagenById(imagenid);
            return res.redirect(`/publicaciones/${imagen.publicacionid}`);
        }

        await saveValoracion({ puntaje, usuarioid, imagenid });

        const imagen = await getImagenById(imagenid);
        const publicacion = await getPublicacionById(imagen.publicacionid);

        if (publicacion.usuarioid != usuarioid) {
            await saveNotificacion({
                usuarioid: publicacion.usuarioid,
                mensaje: `${req.session.usuario.nombre} valoró tu imagen`
            });
        }

        if (esPeticionAjax) {
            const estadisticas = await getEstadisticasValoracion(imagenid);

            return res.status(201).json({
                valoracion: {
                    promedio: estadisticas.promedio,
                    cantidad: estadisticas.cantidad
                }
            });
        }

        res.redirect(`/publicaciones/${imagen.publicacionid}`);
    } catch (error) {
        console.error(error);

        if (esPeticionAjax) {
            return res.status(500).json({
                error: "Error al enviar la valoración. Intentá de nuevo."
            });
        }

        req.session.error = "Error al enviar la valoración. Intentá de nuevo.";
        res.redirect("back");
    }
}
export async function getMejorValoradas(req, res) {

    try {

        const imagenes = await ordenarValoraciones();

        res.render("valoraciones/mejorValoradas", {
            imagenes,
            usuarioLogueado: req.session.usuario
        });

    } catch (error) {

        console.error(error);

        req.session.error = "Error al cargar las imágenes mejor valoradas.";

        res.redirect("/publicaciones");
    }
}