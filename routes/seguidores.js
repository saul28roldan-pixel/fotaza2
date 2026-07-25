import express from "express";

import {
    postSeguirUsuario,
    getMisSeguidores,
    getMisSeguidos,
    postDejarDeSeguir
} from "../controllers/seguidores.js";
import { estaLogueado } from "../middlewares/auth.js";

const router = express.Router();

router.post("/usuarios/:id/seguir", estaLogueado, postSeguirUsuario);
router.post("/usuarios/:id/dejar-de-seguir", estaLogueado, postDejarDeSeguir);
router.get("/mis-seguidores", estaLogueado, getMisSeguidores);
router.get("/mis-seguidos", estaLogueado, getMisSeguidos);

export default router;