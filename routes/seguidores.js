import express from "express";

import {
    postSeguirUsuario,getMisSeguidores,getMisSeguidos,postDejarDeSeguir
} from "../controllers/seguidores.js";

const router = express.Router();

router.post(
    "/usuarios/:id/seguir",
    postSeguirUsuario
);

router.post("/usuarios/:id/dejar-de-seguir", postDejarDeSeguir);
router.get(
    "/mis-seguidores",
    getMisSeguidores
);

router.get(
    "/mis-seguidos",
    getMisSeguidos
);


export default router;
