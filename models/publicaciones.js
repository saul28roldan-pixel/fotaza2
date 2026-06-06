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
export async function bajaPublicacion(
    id
) {

    const query = `
        DELETE FROM publicaciones
        WHERE id = $1
    `;

    await pool.query(
        query,
        [id]
    );

}

export async function getPublicacionesDenunciadas() {

    const query = `
        SELECT DISTINCT p.*
        FROM publicaciones p
        JOIN imagenes i
            ON p.id = i.publicacionid
        JOIN denuncias d
            ON i.id = d.imagenid
    `;

    const result =
        await pool.query(query);

    return result.rows;
}
export async function deletePublicacion(
    id
) {

    const query = `
        DELETE FROM publicaciones
        WHERE id = $1
    `;

    await pool.query(
        query,
        [id]
    );

}