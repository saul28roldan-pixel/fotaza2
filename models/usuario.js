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