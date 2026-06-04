import pool from "../db/conexion.js";

export async function saveOnePublicacion(publicacion) {

    const consulta = `
        INSERT INTO publicaciones
        (titulo, descripcion, usuarioid)
        VALUES
        ($1, $2, $3)
        RETURNING id
    `;

    const resultado = await pool.query(
        consulta,
        [
            publicacion.titulo,
            publicacion.descripcion,
            publicacion.usuarioid
        ]
    );

    return resultado.rows[0];
}
export async function getAllPublicaciones() {

    const consulta = `
        SELECT
            p.*,
            u.nombre,
            u.apellido
        FROM publicaciones p
        INNER JOIN usuarios u
        ON p.usuarioid = u.id
    `;

    const resultado = await pool.query(consulta);

    return resultado.rows;
}
export async function getPublicacionById(id) {

    const consulta = `
        SELECT
            p.*,
            u.nombre,
            u.apellido
        FROM publicaciones p
        INNER JOIN usuarios u
        ON p.usuarioid = u.id
        WHERE p.id = $1
    `;

    const resultado = await pool.query(
        consulta,
        [id]
    );

    return resultado.rows[0];
}
export async function getPublicacionesByUsuario(usuarioid) {

    const consulta = `
        SELECT *
        FROM publicaciones
        WHERE usuarioid = $1
    `;

    const resultado = await pool.query(
        consulta,
        [usuarioid]
    );

    return resultado.rows;
}
export async function getPublicacionesPublicas() {

    const consulta = `
        SELECT *
        FROM publicaciones
    `;

    const resultado =
        await pool.query(consulta);

    return resultado.rows;
}