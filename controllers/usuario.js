import { saveOneUsuario, getUsuarioByEmail,getUsuarioById } from "../models/usuario.js";


import { getPublicacionesByUsuario } from "../models/publicaciones.js";
import {
    getCantidadSeguidores,
    getCantidadSeguidos,
    existeSeguimiento
} from "../models/seguidores.js";

import bcrypt from "bcrypt";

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
const hash = await bcrypt.hash(contrasena, 10);
        const nuevoUsuario = { nombre, apellido, email, contrasena:hash };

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

        const coincide = await bcrypt.compare(
    contrasena,
    usuario.contrasena
);

if (!coincide) {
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


export async function getPerfilUsuario(req, res) {

    try {
        const usuario = await getUsuarioById(req.params.id);

        if (!usuario) {
            req.session.error = "El usuario no existe.";
            return res.redirect("/publicaciones");
        }

        const publicaciones = await getPublicacionesByUsuario(usuario.id);
        const cantidadSeguidores = await getCantidadSeguidores(usuario.id);
        const cantidadSeguidos = await getCantidadSeguidos(usuario.id);

        let yaSigo = false;
        if (req.session.usuario) {
            yaSigo = !!(await existeSeguimiento(req.session.usuario.id, usuario.id));
        }

        res.render("usuario/perfil", {
            usuario,
            publicaciones,
            cantidadSeguidores,
            cantidadSeguidos,
            yaSigo,
            usuarioLogueado: req.session.usuario
        });
    } catch (error) {
        console.error(error);
        req.session.error = "Error al cargar el perfil del usuario.";
        res.redirect("/publicaciones");
    }
}