import express from "express";

import { postValoracion,getMejorValoradas } from "../controllers/valoraciones.js";
import { estaLogueado } from "../middlewares/auth.js";

const router = express.Router();

router.post("/imagenes/:id/valorar", estaLogueado, postValoracion);
router.get(
    "/mejor-valoradas",
    estaLogueado,
    getMejorValoradas
);
export default router;