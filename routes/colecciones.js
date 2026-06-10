import express from "express";

import {
    formCrearColeccion,
    saveColeccion,
    getMisColecciones,
    getColeccion,
    addPublicacion
} from "../controllers/colecciones.js";

const router = express.Router();

router.get("/colecciones", getMisColecciones);
router.get("/colecciones/crear", formCrearColeccion);  
router.post("/colecciones/crear", saveColeccion);
router.post("/colecciones/agregar", addPublicacion);
router.get("/colecciones/:id", getColeccion);         

export default router;