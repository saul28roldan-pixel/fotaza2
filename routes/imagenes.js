import express from "express";
import {
    postImagen,
  
} from "../controllers/imagenes.js";

const router = express.Router();


router.post("/publicaciones/:id/imagenes", postImagen);




export default router;