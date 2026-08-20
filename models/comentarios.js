import pool from "../db/conexion.js";


export async function saveComentario(comentario) {

    const consulta = `
        INSERT INTO comentarios (texto, usuarioid, imagenid)
        VALUES ($1, $2, $3)
        RETURNING id
    `;

    const resultado = await pool.query(consulta, [
        comentario.texto,
        comentario.usuarioid,
        comentario.imagenid
    ]);

    return resultado.rows[0];
}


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
export async function deleteComentariosByPublicacion(
    publicacionid
) {

    const query = `
        DELETE FROM comentarios
        WHERE imagenid IN (
            SELECT id
            FROM imagenes
            WHERE publicacionid = $1
        )
    `;

    await pool.query(
        query,
        [publicacionid]
    );

}
export async function deleteComentario(comentarioid) {
    await pool.query(
        "DELETE FROM comentarios WHERE id = $1",
        [comentarioid]
    );
}