import pool  from "../db/conexion.js";

export async function saveNotificacion(notificacion) {

    const query = `
        INSERT INTO notificaciones
        (usuarioid, mensaje)
        VALUES ($1, $2)
    `;

    await pool.query(query, [
        notificacion.usuarioid,
        notificacion.mensaje
    ]);
}

export async function getNotificaciones(usuarioid) {

    const query = `
        SELECT *
        FROM notificaciones
        WHERE usuarioid = $1
        ORDER BY fecha DESC
    `;

    const result = await pool.query(query, [usuarioid]);

    return result.rows;
}
export async function marcarComoLeida(
    id
) {

    const query = `
        UPDATE notificaciones
        SET leida = true
        WHERE id = $1
    `;

    await pool.query(
        query,
        [id]
    );

}