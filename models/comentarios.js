import pool from "../db/conexion.js";

// Guardar comentario
export async function saveComentario(comentario) {

    const consulta = `
        INSERT INTO comentarios (texto, usuarioid, imagenid)
        VALUES ($1, $2, $3)
    `;

    await pool.query(consulta, [
        comentario.texto,
        comentario.usuarioid,
        comentario.imagenid
    ]);
}

// Traer comentarios de una imagen
export async function getComentariosByImagen(imagenid) {

    const consulta = `
        SELECT c.*, u.nombre, u.apellido
        FROM comentarios c
        INNER JOIN usuarios u ON c.usuarioid = u.id
        WHERE c.imagenid = $1
        ORDER BY c.id DESC
    `;

    const resultado = await pool.query(consulta, [imagenid]);

    return resultado.rows;
}