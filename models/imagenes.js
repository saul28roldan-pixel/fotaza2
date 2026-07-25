import pool from "../db/conexion.js";

export async function saveImagen(imagen) {

    const consulta = `
        INSERT INTO imagenes (nombre, tipo, imagen, publicacionid, copyright)
        VALUES ($1, $2, $3, $4,$5)
    `;

    await pool.query(consulta, [
        imagen.nombre,
        imagen.tipo,
        imagen.imagen,
        imagen.publicacionid,
        imagen.copyright
    ]);
}

export async function getImagenesByPublicacion(publicacionid) {

    const consulta = `
        SELECT *
        FROM imagenes
        WHERE publicacionid = $1
    `;

    const resultado = await pool.query(
        consulta,
        [publicacionid]
    );

    return resultado.rows;
}

export async function getImagenById(id) {

    const consulta = `
        SELECT *
        FROM imagenes
        WHERE id = $1
    `;

    const resultado = await pool.query(
        consulta,
        [id]
    );

    return resultado.rows[0];
}

export async function deleteImagenesByPublicacion(publicacionid) {

    const consulta = `
        DELETE FROM imagenes
        WHERE publicacionid = $1
    `;

    await pool.query(
        consulta,
        [publicacionid]
    );
}
 export async function getImagenesPublicasByPublicacion(publicacionid) {

    const consulta = `
        SELECT *
        FROM imagenes
        WHERE publicacionid = $1
          AND copyright = false
    `;

    const resultado = await pool.query(consulta, [publicacionid]);

    return resultado.rows;
}