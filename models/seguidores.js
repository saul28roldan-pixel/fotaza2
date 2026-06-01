import pool from "../db/conexion.js";

export async function seguir(seguidorId, seguidoId) {

    const consulta = `
        INSERT INTO seguidores (seguidorid, seguidoid)
        VALUES ($1, $2)
    `;

    await pool.query(consulta, [seguidorId, seguidoId]);
}

export async function yaSigue(seguidorId, seguidoId) {
    const consulta = `
        SELECT * FROM seguidores
        WHERE seguidorid = $1 AND seguidoid = $2
    `;

    const resultado = await pool.query(consulta, [seguidorId, seguidoId]);

    return resultado.rows.length > 0;
}