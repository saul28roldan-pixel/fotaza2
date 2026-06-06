import { Router } from "express";
import express from "express";
import {
    getValidacion,
    postDesestimar,
    postBajaPublicacion
} from "../controllers/validador.js";

const router = express.Router();



router.get(
    "/validacion",
    getValidacion
);

router.post(
    "/validacion/desestimar/:id",
    postDesestimar
);

router.post(
    "/validacion/baja/:id",
    postBajaPublicacion
);
export default router;