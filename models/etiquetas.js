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