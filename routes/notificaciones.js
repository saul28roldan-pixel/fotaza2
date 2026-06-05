import { Router } from "express";
import {
    getNotificacionesUsuario
} from "../controllers/notificaciones.js";

const router = Router();

router.get(
    "/notificaciones",
    getNotificacionesUsuario
);

export default router;