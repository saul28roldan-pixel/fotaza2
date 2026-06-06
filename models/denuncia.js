import  pool  from "../db/conexion.js";

export async function saveDenuncia(
    denuncia
) {

    const query = `
        INSERT INTO denuncias
        (
            usuarioid,
            imagenid,
            motivo,
            descripcion
        )
        VALUES ($1,$2,$3,$4)
    `;

    await pool.query(
        query,
        [
            denuncia.usuarioid,
            denuncia.imagenid,
            denuncia.motivo,
            denuncia.descripcion
        ]
    );

}
export async function existeDenuncia(
    usuarioid,
    imagenid
) {

    const query = `
        SELECT *
        FROM denuncias
        WHERE usuarioid = $1
        AND imagenid = $2
    `;

    const result =
        await pool.query(
            query,
            [usuarioid, imagenid]
        );

    return result.rows.length > 0;
}


export async function tieneDenunciasEnPublicacion(
    publicacionid
) {

    const query = `
        SELECT *
        FROM denuncias d
        JOIN imagenes i
            ON d.imagenid = i.id
        WHERE i.publicacionid = $1
    `;

    const result =
        await pool.query(
            query,
            [publicacionid]
        );

    return result.rows.length > 0;
}
export async function deleteDenunciasByImagen(
    imagenid
) {

    const query = `
        DELETE FROM denuncias
        WHERE imagenid = $1
    `;

    await pool.query(
        query,
        [imagenid]
    );

}
export async function getCantidadDenuncias(
    imagenid
) {

    const query = `
        SELECT COUNT(*) cantidad
        FROM denuncias
        WHERE imagenid = $1
    `;

    const result =
        await pool.query(
            query,
            [imagenid]
        );

    return result.rows[0].cantidad;
}
export async function deleteDenunciasByPublicacion(
    publicacionid
) {

    const query = `
        DELETE FROM denuncias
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
export async function saveDenunciaComentario(denuncia) {
    const query = `
        INSERT INTO denuncias (usuarioid, comentarioid, motivo, descripcion)
        VALUES ($1, $2, $3, $4)
    `;
    await pool.query(query, [
        denuncia.usuarioid,
        denuncia.comentarioid,
        denuncia.motivo,
        denuncia.descripcion
    ]);
}

export async function getComentariosDenunciadosByPublicacion(publicacionid) {
    const query = `
        SELECT d.id, d.motivo, d.descripcion, c.id AS comentarioid, c.texto, u.nombre, u.apellido
        FROM denuncias d
        JOIN comentarios c ON d.comentarioid = c.id
        JOIN usuarios u ON c.usuarioid = u.id
        JOIN imagenes i ON c.imagenid = i.id
        WHERE i.publicacionid = $1
    `;
    const result = await pool.query(query, [publicacionid]);
    return result.rows;
}
export async function deleteDenunciasByComentario(comentarioid) {
    await pool.query(
        "DELETE FROM denuncias WHERE comentarioid = $1",
        [comentarioid]
    );
}