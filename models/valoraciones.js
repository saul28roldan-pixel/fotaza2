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


export async function ordenarValoraciones() {

    const consulta = `
        SELECT
            i.*,
            ROUND(AVG(v.puntaje)::numeric, 2) AS promedio,
            COUNT(v.id) AS cantidad_votos
        FROM imagenes i
        INNER JOIN valoraciones v
            ON i.id = v.imagenid
        GROUP BY i.id
        HAVING COUNT(v.id) > 3
        ORDER BY AVG(v.puntaje) DESC;
    `;

    const resultado = await pool.query(consulta);

    return resultado.rows;
}