import { saveOneUsuario } from "../models/usuario.js";

export function getRegistro(req, res) {

    res.render("usuario/registro");

}

export async function postRegistro(req, res) {

    const nuevoUsuario = {

        nombre: req.body.nombre,
        apellido: req.body.apellido,
        email: req.body.email,
        contrasena: req.body.contrasena

    };

    await saveOneUsuario(nuevoUsuario);

    res.send("Usuario registrado");

}