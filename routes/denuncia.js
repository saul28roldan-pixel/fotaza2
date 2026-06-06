import { Router } from "express";

import {
    postDenuncia
} from "../controllers/denuncia.js";

const router = Router();

router.post(
    "/imagenes/:id/denunciar",
    postDenuncia
);

export default router;