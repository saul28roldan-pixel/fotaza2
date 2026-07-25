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
            u.id,
            u.nombre,
            u.apellido
        FROM mensajes m
        JOIN usuarios u
            ON u.id = CASE
                WHEN m.remitenteid = $1 THEN m.destinatarioid
                ELSE m.remitenteid
            END
        WHERE m.remitenteid = $1
           OR m.destinatarioid = $1
    `;

    const result = await pool.query(query, [usuarioid]);

    return result.rows;
}