import express from "express";
import {
    postMeInteresa,
    getConversacion,
    postMensaje,
    getBandeja
} from "../controllers/mensajes.js";

const router = express.Router();

router.post("/imagenes/:id/me-interesa", postMeInteresa);
router.get("/mensajes", getBandeja);
router.get("/mensajes/:id", getConversacion);
router.post("/mensajes/:id", postMensaje);

export default router;