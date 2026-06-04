import express from "express";

import {
    getNuevaPublicacion,
    postNuevaPublicacion,
    getPublicaciones,
    getPublicacion,
    getMisPublicaciones,getPublicacionesUsuario,getContenidoPublico
} from "../controllers/publicaciones.js";

const router = express.Router();

router.get("/publicaciones", getPublicaciones);

router.get(
    "/mis-publicaciones",
    getMisPublicaciones
);

router.get(
    "/publicaciones/nueva",
    getNuevaPublicacion
);

router.post(
    "/publicaciones/nueva",
    postNuevaPublicacion
);

router.get(
    "/publicaciones/:id",
    getPublicacion
);

router.get(
    "/usuarios/:id/publicaciones",
    getPublicacionesUsuario
);
router.get(
    "/explorar",
    getContenidoPublico
);
export default router;