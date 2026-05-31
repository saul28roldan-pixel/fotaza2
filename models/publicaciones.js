import pool from "../db/conexion.js";

export async function saveOnePublicacion(publicacion) {

    const consulta = `
        INSERT INTO publicaciones
        (titulo, descripcion, usuarioid)
        VALUES
        ($1, $2, $3)
    `;

    await pool.query(
        consulta,
        [
            publicacion.titulo,
            publicacion.descripcion,
            publicacion.usuarioid
        ]
    );
}