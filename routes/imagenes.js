import express from "express";

import {
    postImagen,
    upload,
    getImagen,getDetallePublico
} from "../controllers/imagenes.js";
import { estaLogueado } from "../middlewares/auth.js";

const router = express.Router();

router.post("/publicaciones/:id/imagenes", estaLogueado, upload.single("imagen"), postImagen);
router.get("/imagenes/:id", getImagen);
router.get("/publico/:id", getDetallePublico);
export default router;