import express from "express";
import dotenv from "dotenv";

import usuariosRouter from "./routes/usuario.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT;


app.set("view engine", "pug");


app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(usuariosRouter);


app.get("/", (req, res) => {
    res.send("Fotaza funcionando");
});


app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
});
