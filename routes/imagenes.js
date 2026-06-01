import express from "express";
import {
    postImagen,
    getImagenes
} from "../controllers/imagenes.js";

const router = express.Router();


router.post("/publicaciones/:id/imagenes", postImagen);


router.get("/publicaciones/:id/imagenes", getImagenes);

export default router;