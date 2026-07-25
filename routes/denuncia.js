import { Router } from "express";

import { postDenuncia } from "../controllers/denuncia.js";
import { estaLogueado } from "../middlewares/auth.js";

const router = Router();

router.post("/imagenes/:id/denunciar", estaLogueado, postDenuncia);

export default router;