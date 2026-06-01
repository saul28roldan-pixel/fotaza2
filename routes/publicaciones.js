import express from "express";

import {
    getNuevaPublicacion,
    postNuevaPublicacion,
    getPublicaciones,
    getPublicacion,
    getMisPublicaciones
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

export default router;