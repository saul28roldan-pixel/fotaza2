import pool from "../db/conexion.js";

export async function getAllUsuarios() {

    const resultado = await pool.query(
        "SELECT * FROM usuarios"
    );

    return resultado.rows;
}

export async function saveOneUsuario(usuario) {

    const consulta = `
        INSERT INTO usuarios
        (nombre, apellido, email, contrasena)
        VALUES
        ($1, $2, $3, $4)
    `;

    await pool.query(
        consulta,
        [
            usuario.nombre,
            usuario.apellido,
            usuario.email,
            usuario.contrasena
        ]
    );
}
export async function getUsuarioByEmail(email) {

    const resultado = await pool.query(
        "SELECT * FROM usuarios WHERE email = $1",
        [email]
    );

    return resultado.rows[0];
}

export async function desactivarUsuario(
    usuarioid
) {

    const query = `
        UPDATE usuarios
        SET activo = false
        WHERE id = $1
    `;

    await pool.query(
        query,
        [usuarioid]
    );

}
export async function getUsuarioById(
    id
) {

    const query = `
        SELECT *
        FROM usuarios
        WHERE id = $1
    `;

    const result =
        await pool.query(
            query,
            [id]
        );

    return result.rows[0];
}
export async function sumarPublicacionBajada(
    usuarioid
) {

    const query = `
        UPDATE usuarios
        SET publicacionesbajadas =
            publicacionesbajadas + 1
        WHERE id = $1
    `;

    await pool.query(
        query,
        [usuarioid]
    );

}
