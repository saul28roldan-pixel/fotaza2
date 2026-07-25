import { Router } from "express";

import {
    getNotificacionesUsuario,
    postMarcarLeida
} from "../controllers/notificaciones.js";
import { estaLogueado } from "../middlewares/auth.js";

const router = Router();

router.get("/notificaciones", estaLogueado, getNotificacionesUsuario);
router.post("/notificaciones/leer/:id", estaLogueado, postMarcarLeida);

export default router;