import express from "express";
import {
    postImagen,
    upload
} from "../controllers/imagenes.js";

const router = express.Router();

router.post(
    "/publicaciones/:id/imagenes",
    upload.single("imagen"),
    postImagen
);

export default router;