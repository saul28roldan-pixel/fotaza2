import express from "express";

import {
    postSeguirUsuario,getMisSeguidores,getMisSeguidos
} from "../controllers/seguidores.js";

const router = express.Router();

router.post(
    "/usuarios/:id/seguir",
    postSeguirUsuario
);


router.get(
    "/mis-seguidores",
    getMisSeguidores
);

router.get(
    "/mis-seguidos",
    getMisSeguidos
);


export default router;
