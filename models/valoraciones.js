import pool from "../db/conexion.js";

export async function saveValoracion(
    valoracion
) {

    const consulta = `
        INSERT INTO valoraciones
        (puntaje, usuarioid, imagenid)
        VALUES
        ($1, $2, $3)
    `;

    await pool.query(
        consulta,
        [
            valoracion.puntaje,
            valoracion.usuarioid,
            valoracion.imagenid
        ]
    );
}
export async function existeValoracion(
    usuarioid,
    imagenid
) {

    const consulta = `
        SELECT *
        FROM valoraciones
        WHERE usuarioid = $1
        AND imagenid = $2
    `;

    const resultado =
        await pool.query(
            consulta,
            [usuarioid, imagenid]
        );

    return resultado.rows[0];
}