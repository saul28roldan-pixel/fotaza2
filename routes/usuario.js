import express from "express";

import {
    getRegistro,
    postRegistro,
      getLogin,
    postLogin
} from "../controllers/usuario.js";

const router = express.Router();

router.get("/registro", getRegistro);

router.post("/registro", postRegistro);
// prueba github
router.get("/login", getLogin);

router.post("/login", postLogin);


export default router;
