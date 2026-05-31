import express from "express";

import {
    getNuevaPublicacion,
    postNuevaPublicacion,
    getPublicaciones
} from "../controllers/publicaciones.js";

const router = express.Router();

router.get("/publicaciones/nueva", getNuevaPublicacion);

router.post("/publicaciones/nueva", postNuevaPublicacion);


router.get("/publicaciones", getPublicaciones);
export default router;