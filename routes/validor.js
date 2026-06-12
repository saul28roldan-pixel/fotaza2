import express from "express";
import {
    getValidacion,
    postDesestimar,
    postBajaPublicacion,
    esValidador
} from "../controllers/validador.js";

const router = express.Router();

router.get("/validacion", esValidador, getValidacion);
router.post("/validacion/desestimar/:id", esValidador, postDesestimar);
router.post("/validacion/baja/:id", esValidador, postBajaPublicacion);

export default router;