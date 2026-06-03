import express from "express";

import {
    postValoracion
} from "../controllers/valoraciones.js";

const router = express.Router();

router.post(
    "/imagenes/:id/valorar",
    postValoracion
);

export default router;