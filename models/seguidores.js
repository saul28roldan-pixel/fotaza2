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
export async function getSeguidores(usuarioid) {

    const consulta = `
        SELECT u.*
        FROM seguidores s
        INNER JOIN usuarios u
        ON s.seguidorid = u.id
        WHERE s.seguidoid = $1
    `;

    const resultado =
        await pool.query(
            consulta,
            [usuarioid]
        );

    return resultado.rows;
}
export async function getSeguidos(usuarioid) {

    const consulta = `
        SELECT u.*
        FROM seguidores s
        INNER JOIN usuarios u
        ON s.seguidoid = u.id
        WHERE s.seguidorid = $1
    `;

    const resultado =
        await pool.query(
            consulta,
            [usuarioid]
        );

    return resultado.rows;
}
export async function getCantidadSeguidores(usuarioid) {

    const consulta = `
        SELECT COUNT(*) cantidad
        FROM seguidores
        WHERE seguidoid = $1
    `;

    const resultado =
        await pool.query(
            consulta,
            [usuarioid]
        );

    return resultado.rows[0].cantidad;
}
export async function getCantidadSeguidos(usuarioid) {

    const consulta = `
        SELECT COUNT(*) cantidad
        FROM seguidores
        WHERE seguidorid = $1
    `;

    const resultado =
        await pool.query(
            consulta,
            [usuarioid]
        );

    return resultado.rows[0].cantidad;
}export async function dejarDeSeguir(seguidorid, seguidoid) {
    const consulta = `
        DELETE FROM seguidores
        WHERE seguidorid = $1
        AND seguidoid = $2
    `;
    await pool.query(consulta, [seguidorid, seguidoid]);
}