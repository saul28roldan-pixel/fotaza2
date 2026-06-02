import pool from "../db/conexion.js";

export async function seguirUsuario(
    seguidorid,
    seguidoid
) {

    const consulta = `
        INSERT INTO seguidores
        (seguidorid, seguidoid)
        VALUES
        ($1, $2)
    `;

    await pool.query(
        consulta,
        [seguidorid, seguidoid]
    );
}

export async function existeSeguimiento(
    seguidorid,
    seguidoid
) {

    const consulta = `
        SELECT *
        FROM seguidores
        WHERE seguidorid = $1
        AND seguidoid = $2
    `;

    const resultado = await pool.query(
        consulta,
        [seguidorid, seguidoid]
    );

    return resultado.rows[0];
}