import pool from "../db/conexion.js";

export async function saveMensaje(mensaje) {
    const query = `
        INSERT INTO mensajes (remitenteid, destinatarioid, texto)
        VALUES ($1, $2, $3)
    `;
    await pool.query(query, [
        mensaje.remitenteid,
        mensaje.destinatarioid,
        mensaje.texto
    ]);
}

export async function getMensajesBetweenUsers(usuarioid1, usuarioid2) {
    const query = `
        SELECT m.*, u.nombre, u.apellido
        FROM mensajes m
        JOIN usuarios u ON m.remitenteid = u.id
        WHERE (m.remitenteid = $1 AND m.destinatarioid = $2)
        OR (m.remitenteid = $2 AND m.destinatarioid = $1)
        ORDER BY m.fecha ASC
    `;
    const result = await pool.query(query, [usuarioid1, usuarioid2]);
    return result.rows;
}
export async function getConversaciones(usuarioid) {
    const query = `
        SELECT DISTINCT
            CASE
                WHEN remitenteid = $1 THEN destinatarioid
                ELSE remitenteid
            END AS otrousuarioid
        FROM mensajes
        WHERE remitenteid = $1 OR destinatarioid = $1
    `;
    const result = await pool.query(query, [usuarioid]);
    return result.rows;
}