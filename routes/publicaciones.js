import express from "express";

import {
    getNuevaPublicacion,
    postNuevaPublicacion,
    getPublicaciones,
    getPublicacion
} from "../controllers/publicaciones.js";

const router = express.Router();

router.get("/publicaciones/nueva", getNuevaPublicacion);
router.post("/publicaciones/nueva", postNuevaPublicacion);

router.get("/publicaciones", getPublicaciones);

router.get("/publicaciones/:id", getPublicacion);

export default router;