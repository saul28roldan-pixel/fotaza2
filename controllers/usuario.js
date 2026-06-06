import { saveOneUsuario,getUsuarioByEmail } from "../models/usuario.js";

export function getRegistro(req, res) {

    res.render("usuario/registro");

}
export function getLogin(req, res) {

    res.render("usuario/login");

}
export async function postRegistro(req, res) {

    const nuevoUsuario = {

        nombre: req.body.nombre,
        apellido: req.body.apellido,
        email: req.body.email,
        contrasena: req.body.contrasena

    };

    await saveOneUsuario(nuevoUsuario);

   res.redirect("/login");

}
export async function postLogin(req, res) {

    const email = req.body.email;
    const contrasena = req.body.contrasena;

    const usuario = await getUsuarioByEmail(email);
 


    if (!usuario) {

        return res.send("Usuario no encontrado");

    }

    if (usuario.contrasena !== contrasena) {

        return res.send("Contraseña incorrecta");

    }
if (!usuario.activo) {

    return res.send(
        "Tu cuenta ha sido inactivada"
    );
    }
   req.session.usuario = usuario;
    
res.redirect("/publicaciones");

}
