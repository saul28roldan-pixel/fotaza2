import express from "express";

import {
    postSeguirUsuario
} from "../controllers/seguidores.js";

const router = express.Router();

router.post(
    "/usuarios/:id/seguir",
    postSeguirUsuario
);

export default router;