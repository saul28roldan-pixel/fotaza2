import pool from "../db/conexion.js";

export async function saveImagen(imagen) {

    const consulta = `
        INSERT INTO imagenes (ruta, publicacionid)
        VALUES ($1, $2)
    `;

    await pool.query(consulta, [
        imagen.ruta,
        imagen.publicacionid
    ]);
}

export async function getImagenesByPublicacion(publicacionid) {

    const consulta = `
        SELECT * FROM imagenes
        WHERE publicacionid = $1
    `;

    const resultado = await pool.query(consulta, [publicacionid]);

    return resultado.rows;
}
export async function getImagenById(id) {

    const consulta = `
        SELECT *
        FROM imagenes
        WHERE id = $1
    `;

    const resultado =
        await pool.query(
            consulta,
            [id]
        );

    return resultado.rows[0];
}
export async function deleteImagenesByPublicacion(
    publicacionid
) {

    const query = `
        DELETE FROM imagenes
        WHERE publicacionid = $1
    `;

    await pool.query(
        query,
        [publicacionid]
    );

}