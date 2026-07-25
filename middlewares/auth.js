export function estaLogueado(req, res, next) {
    if (!req.session.usuario) {
        req.session.error = "Tenés que iniciar sesión para acceder a esa página.";
        return res.redirect("/login");
    }
    next();
}