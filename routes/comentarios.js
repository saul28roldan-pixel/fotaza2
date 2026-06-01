import express from "express";
import { postComentario } from "../controllers/comentarios.js";

const router = express.Router();


router.post("/publicaciones/:id/comentarios", postComentario);

export default router;