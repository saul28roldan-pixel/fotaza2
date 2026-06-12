import express from "express";
import dotenv from "dotenv";
import session from "express-session";
import usuariosRouter from "./routes/usuario.js";
import publicacionesRouter from "./routes/publicaciones.js";
import seguidoresRouter from "./routes/seguidores.js";
import imagenesRouter from "./routes/imagenes.js";
import comentariosRouter from "./routes/comentarios.js";
import valoracionRouter from "./routes/valoraciones.js";
import notificacionesRouter from "./routes/notificaciones.js";
import denunciasRouter from "./routes/denuncia.js";
import validorRouter from "./routes/validor.js";
import mensajesRouter from "./routes/mensajes.js";
import coleccionesRouter from "./routes/colecciones.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

app.set("view engine", "pug");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.use(
    session({
        secret: process.env.SESSION_SECRET || "fotaza2026",
        resave: false,
        saveUninitialized: false
    })
);

// Inyecta el error en todas las vistas y lo borra de la sesión
app.use((req, res, next) => {
    res.locals.error = req.session.error || null;
    delete req.session.error;
    next();
});

app.use(coleccionesRouter);
app.use(mensajesRouter);
app.use(publicacionesRouter);
app.use(usuariosRouter);
app.use(comentariosRouter);
app.use(seguidoresRouter);
app.use(imagenesRouter);
app.use(valoracionRouter);
app.use(notificacionesRouter);
app.use(denunciasRouter);
app.use("/", validorRouter);

app.get("/", (req, res) => {
    

    if (req.session.usuario) {
        return res.redirect("/publicaciones");
    }

    res.render("inicio");
});

app.get("/logout", (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.send("Error al cerrar sesión");
        }
        res.redirect("/");
    });
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
});