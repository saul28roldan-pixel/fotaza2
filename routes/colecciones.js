import express from "express";

import {
    formCrearColeccion,
    saveColeccion,
    getMisColecciones,
    getColeccion,
    addPublicacion
} from "../controllers/colecciones.js";

const router = express.Router();

router.get(
    "/crear",
    formCrearColeccion
);

router.post(
    "/crear",
    saveColeccion
);

router.get(
    "/",
    getMisColecciones
);

router.get(
    "/:id",
    getColeccion
);

router.post(
    "/agregar",
    addPublicacion
);

export default router;