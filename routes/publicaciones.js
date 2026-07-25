import express from "express";

import {
    getNuevaPublicacion,
    postNuevaPublicacion,
    getPublicaciones,
    getPublicacion,
    getMisPublicaciones,
    getPublicacionesUsuario,
    getContenidoPublico,
    getBuscador,postAbrirComentarios,postCerrarComentarios,getPublicacionesPorEtiqueta
} from "../controllers/publicaciones.js";
import { estaLogueado } from "../middlewares/auth.js";

const router = express.Router();
router.get("/publicaciones/etiqueta/:id", getPublicacionesPorEtiqueta);
router.get("/publicaciones", estaLogueado, getPublicaciones);
router.get("/mis-publicaciones", estaLogueado, getMisPublicaciones);
router.get("/publicaciones/nueva", estaLogueado, getNuevaPublicacion);
router.post("/publicaciones/nueva", estaLogueado, postNuevaPublicacion);
router.get("/publicaciones/:id", estaLogueado, getPublicacion);
router.get("/usuarios/:id/publicaciones", estaLogueado, getPublicacionesUsuario);
router.post("/publicaciones/:id/cerrarComentarios",estaLogueado,postCerrarComentarios);
router.post("/publicaciones/:id/abrirComentarios",estaLogueado,postAbrirComentarios);
router.get("/explorar",getContenidoPublico);
router.get("/buscador", estaLogueado,getBuscador);

export default router;