import express from "express";

import {
    postComentario,
    postDenunciaComentario,
    getDenunciasComentarios,
    postBorrarComentario
} from "../controllers/comentarios.js";
const router = express.Router();
router.post("/comentarios/:id/denunciar", postDenunciaComentario);
router.get("/publicaciones/:id/denuncias-comentarios", getDenunciasComentarios);
router.post("/comentarios/:id/borrar", postBorrarComentario);


router.post(
    "/imagenes/:id/comentarios",
    postComentario
);

export default router;