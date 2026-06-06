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