import express from "express";

import {
    getNuevaPublicacion,
    postNuevaPublicacion
} from "../controllers/publicaciones.js";

const router = express.Router();

router.get("/publicaciones/nueva", getNuevaPublicacion);

router.post("/publicaciones/nueva", postNuevaPublicacion);

export default router;