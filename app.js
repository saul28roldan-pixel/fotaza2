import express from "express";
import dotenv from "dotenv";
import session from "express-session";
import usuariosRouter from "./routes/usuario.js";
import publicacionesRouter from "./routes/publicaciones.js";
dotenv.config();

const app = express();

const PORT = process.env.PORT;


app.set("view engine", "pug");


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
    session({
        secret: "fotaza2026",
        resave: false,
        saveUninitialized: false
    })
);
app.use(publicacionesRouter);
app.use(usuariosRouter);
app.get("/", (req, res) => {

    if (!req.session.usuario) {
        return res.send("No hay usuario logueado");
    }

    res.send(
        `Bienvenido ${req.session.usuario.nombre}`
    );

});









app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
});
