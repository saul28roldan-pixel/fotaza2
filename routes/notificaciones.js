import { Router } from "express";
import {
    getNotificacionesUsuario,postMarcarLeida
} from "../controllers/notificaciones.js";

const router = Router();

router.get(
    "/notificaciones",
    getNotificacionesUsuario
);
router.post(
    "/notificaciones/leer/:id",
    postMarcarLeida
);
export default router;