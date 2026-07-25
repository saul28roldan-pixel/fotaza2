import pool from "../db/conexion.js";

export async function getAllEtiquetas() {
    const result = await pool.query("SELECT * FROM etiquetas ORDER BY nombre ASC");
    return result.rows;
}

export async function saveEtiquetaPublicacion(publicacionid, etiquetaid) {
    await pool.query(
        "INSERT INTO publicaciones_etiquetas (publicacionid, etiquetaid) VALUES ($1, $2)",
        [publicacionid, etiquetaid]
    );
}
export async function deleteEtiquetasByPublicacion(publicacionid) {
    await pool.query(
        "DELETE FROM publicaciones_etiquetas WHERE publicacionid = $1",
        [publicacionid]
    );
}
export async function getEtiquetasByPublicacion(publicacionid) {
    const query = `
        SELECT e.*
        FROM etiquetas e
        INNER JOIN publicaciones_etiquetas pe
            ON e.id = pe.etiquetaid
        WHERE pe.publicacionid = $1
        ORDER BY e.nombre ASC
    `;

    const result = await pool.query(query, [publicacionid]);
    return result.rows;
}