import pool from '../db/conexion.js';


export async function crearColeccion(usuarioid, nombre) {
    const query = `
        INSERT INTO colecciones(usuarioid, nombre)
        VALUES ($1, $2)
        RETURNING *;
    `;

    const result = await pool.query(query, [usuarioid, nombre]);
    return result.rows[0];
}
export async function getColeccionesByUsuario(usuarioid) {
    const query = `
        SELECT *
        FROM colecciones
        WHERE usuarioid = $1
        ORDER BY nombre;
    `;

    const result = await pool.query(query, [usuarioid]);
    return result.rows;
}
export async function agregarPublicacionAColeccion (coleccionid, publicacionid) {
    const query = `
        INSERT INTO colecciones_publicaciones
        (coleccionid, publicacionid)
        VALUES ($1, $2);
    `;

    await pool.query(query, [coleccionid, publicacionid]);
}
export async function getPublicacionesDeColeccion(coleccionid) {
    const query = `
        SELECT p.*
        FROM publicaciones p
        JOIN colecciones_publicaciones cp
            ON p.id = cp.publicacionid
        WHERE cp.coleccionid = $1;
    `;

    const result = await pool.query(query, [coleccionid]);
    return result.rows;
}
export async function getColeccionById(id) {

    const query = `
        SELECT *
        FROM colecciones
        WHERE id = $1
    `;

    const result = await pool.query(
        query,
        [id]
    );

    return result.rows[0];
}
export async function deleteColeccionesPublicacionesByPublicacion(publicacionid) {
    const query = `
        DELETE FROM colecciones_publicaciones
        WHERE publicacionid = $1
    `;
    await pool.query(query, [publicacionid]);
}