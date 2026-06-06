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
export async function getEstadisticasValoracion(imagenid) {
    const consulta = `
        SELECT
            COUNT(*) AS cantidad,
            ROUND(AVG(puntaje), 1) AS promedio
        FROM valoraciones
        WHERE imagenid = $1
    `;
    const resultado = await pool.query(consulta, [imagenid]);
    return resultado.rows[0];
}
export async function deleteValoracionesByPublicacion(
    publicacionid
) {

    const query = `
        DELETE FROM valoraciones
        WHERE imagenid IN (
            SELECT id
            FROM imagenes
            WHERE publicacionid = $1
        )
    `;

    await pool.query(
        query,
        [publicacionid]
    );

}
