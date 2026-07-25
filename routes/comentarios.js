import express from "express";

import {
    postComentario,
    postDenunciaComentario,
    getDenunciasComentarios,
    postBorrarComentario
} from "../controllers/comentarios.js";
import { estaLogueado } from "../middlewares/auth.js";

const router = express.Router();

router.post("/imagenes/:id/comentarios", estaLogueado, postComentario);
router.post("/comentarios/:id/denunciar", estaLogueado, postDenunciaComentario);
router.post("/comentarios/:id/borrar", estaLogueado, postBorrarComentario);
router.get("/publicaciones/:id/denuncias-comentarios", estaLogueado, getDenunciasComentarios);

export default router;