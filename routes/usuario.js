import express from "express";

import {
    getRegistro,
    postRegistro,
    getLogin,
    postLogin,
    getPerfilUsuario
} from "../controllers/usuario.js";
import { estaLogueado } from "../middlewares/auth.js";

const router = express.Router();

router.get("/registro", getRegistro);
router.post("/registro" ,postRegistro);
router.get("/login",getLogin);
router.post("/login" ,postLogin);

router.get("/usuarios/:id", estaLogueado, getPerfilUsuario);

export default router;