import express from "express";

import {
    getRegistro,
    postRegistro
} from "../controllers/usuario.js";

const router = express.Router();

router.get("/registro", getRegistro);

router.post("/registro", postRegistro);
// prueba github
export default router;
