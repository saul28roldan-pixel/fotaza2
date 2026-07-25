import express from "express";

import {
    formCrearColeccion,
    saveColeccion,
    getMisColecciones,
    getColeccion,
    addPublicacion
} from "../controllers/colecciones.js";
import { estaLogueado } from "../middlewares/auth.js";

const router = express.Router();

router.get("/colecciones", estaLogueado, getMisColecciones);
router.get("/colecciones/crear", estaLogueado, formCrearColeccion);
router.post("/colecciones/crear", estaLogueado, saveColeccion);
router.post("/colecciones/agregar", estaLogueado, addPublicacion);
router.get("/colecciones/:id", estaLogueado, getColeccion);

export default router;