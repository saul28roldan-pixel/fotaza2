import express from "express";
import { postComentario } from "../controllers/comentarios.js";

const router = express.Router();

router.post(
    "/imagenes/:id/comentarios",
    postComentario
);

export default router;