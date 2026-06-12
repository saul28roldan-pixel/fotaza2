import { saveOneUsuario, getUsuarioByEmail } from "../models/usuario.js";

export function getRegistro(req, res) {
    res.render("usuario/registro");
}

export function getLogin(req, res) {
    res.render("usuario/login");
}

export async function postRegistro(req, res) {
    try {
        const { nombre, apellido, email, contrasena } = req.body;

        if (!nombre || !apellido || !email || !contrasena) {
            req.session.error = "Por favor completá todos los campos.";
            return res.redirect("/registro");
        }

        const nuevoUsuario = { nombre, apellido, email, contrasena };

        await saveOneUsuario(nuevoUsuario);

        res.redirect("/login");
    } catch (error) {
        console.error(error);
        req.session.error = "Error al registrarse. Es posible que el email ya esté en uso.";
        res.redirect("/registro");
    }
}

export async function postLogin(req, res) {
    try {
        const email = req.body.email;
        const contrasena = req.body.contrasena;

        if (!email || !contrasena) {
            req.session.error = "Por favor completá todos los campos.";
            return res.redirect("/login");
        }

        const usuario = await getUsuarioByEmail(email);

        if (!usuario) {
            req.session.error = "Usuario no encontrado.";
            return res.redirect("/login");
        }

        if (usuario.contrasena !== contrasena) {
            req.session.error = "Contraseña incorrecta.";
            return res.redirect("/login");
        }

        if (!usuario.activo) {
            req.session.error = "Tu cuenta ha sido inactivada.";
            return res.redirect("/login");
        }

        req.session.usuario = usuario;
        res.redirect("/publicaciones");
    } catch (error) {
        console.error(error);
        req.session.error = "Error al iniciar sesión. Intentá de nuevo.";
        res.redirect("/login");
    }
}