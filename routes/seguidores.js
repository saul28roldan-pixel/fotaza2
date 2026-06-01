import express from "express";
import { postSeguir } from "../controllers/seguidores.js";

const router = express.Router();

router.post("/usuarios/:id/seguir", postSeguir);

export default router;