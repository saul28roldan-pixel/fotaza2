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
 export async function PublicacionesPorEtiqueta(etiquetaid) {

    const sql = `
        SELECT DISTINCT p.*, u.nombre, u.apellido
        FROM publicaciones p
        JOIN usuarios u
            ON u.id = p.usuarioid
        JOIN publicaciones_etiquetas pe
            ON pe.publicacionid = p.id
        WHERE pe.etiquetaid = $1
        ORDER BY p.id DESC;
    `;

    const { rows } = await pool.query(sql, [etiquetaid]);

    return rows;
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
        SELECT p.*, u.nombre, u.apellido
        FROM publicaciones p
        JOIN usuarios u ON p.usuarioid = u.id
    `;

    const resultado =
        await pool.query(consulta);

    return resultado.rows;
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
export async function buscarPublicaciones(titulo, autor, etiqueta) {

    let query = `
        SELECT DISTINCT p.*, u.nombre, u.apellido
        FROM publicaciones p
        JOIN usuarios u ON p.usuarioid = u.id
        LEFT JOIN publicaciones_etiquetas pe ON p.id = pe.publicacionid
        LEFT JOIN etiquetas e ON pe.etiquetaid = e.id
        WHERE 1=1
    `;

    if (titulo) {
        query += ` AND p.titulo ILIKE '%${titulo}%'`;
    }

    if (autor) {
        query += ` AND (u.nombre ILIKE '%${autor}%' OR u.apellido ILIKE '%${autor}%')`;
    }

    if (etiqueta) {
        query += ` AND e.nombre = '${etiqueta}'`;
    }

    const result = await pool.query(query);
    return result.rows;
}
export async function cerrarComentarios(id) {
    
const consulta= 'UPDATE publicaciones Set comentarios_cerrados= true Where id= $1';

await pool.query(consulta,[id]);







}
export async function abrirComentarios(id) {
    
const consulta= 'UPDATE publicaciones Set comentarios_cerrados= false Where id= $1';

await pool.query(consulta,[id]);







}