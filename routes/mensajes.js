import express from "express";

import {
    postMeInteresa,
    getConversacion,
    postMensaje,
    getBandeja
} from "../controllers/mensajes.js";
import { estaLogueado } from "../middlewares/auth.js";

const router = express.Router();

router.post("/imagenes/:id/me-interesa", estaLogueado, postMeInteresa);
router.get("/mensajes", estaLogueado, getBandeja);
router.get("/mensajes/:id", estaLogueado, getConversacion);
router.post("/mensajes/:id", estaLogueado, postMensaje);

export default router;