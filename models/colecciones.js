import pool from '../db/conexiones.js';


async function crearColeccion(usuarioid, nombre) {
    const query = `
        INSERT INTO colecciones(usuarioid, nombre)
        VALUES ($1, $2)
        RETURNING *;
    `;

    const result = await db.query(query, [usuarioid, nombre]);
    return result.rows[0];
}
async function obtenerColeccionesDeUsuario(usuarioid) {
    const query = `
        SELECT *
        FROM colecciones
        WHERE usuarioid = $1
        ORDER BY nombre;
    `;

    const result = await db.query(query, [usuarioid]);
    return result.rows;
}
async function agregarPublicacion(coleccionid, publicacionid) {
    const query = `
        INSERT INTO colecciones_publicaciones
        (coleccionid, publicacionid)
        VALUES ($1, $2);
    `;

    await db.query(query, [coleccionid, publicacionid]);
}
async function obtenerPublicacionesDeColeccion(coleccionid) {
    const query = `
        SELECT p.*
        FROM publicaciones p
        JOIN colecciones_publicaciones cp
            ON p.id = cp.publicacionid
        WHERE cp.coleccionid = $1;
    `;

    const result = await db.query(query, [coleccionid]);
    return result.rows;
}
export async function getColeccionById(id) {

    const query = `
        SELECT *
        FROM colecciones
        WHERE id = $1
    `;

    const result = await pool.query(
        query,
        [id]
    );

    return result.rows[0];
}
export async function saveColeccion(
    req,
    res
) {

    const usuarioid =
        req.session.usuarioLogueado.id;

    await crearColeccion(
        usuarioid,
        req.body.nombre
    );

    res.redirect("/colecciones");
}
export async function getMisColecciones(
    req,
    res
) {

    const usuarioid =
        req.session.usuarioLogueado.id;

    const colecciones =
        await getColeccionesByUsuario(
            usuarioid
        );

    res.render(
        "colecciones",
        { colecciones }
    );
}
export async function getColeccion(
    req,
    res
) {

    const coleccion =
        await getColeccionById(
            req.params.id
        );

    const publicaciones =
        await getPublicacionesDeColeccion(
            req.params.id
        );

    res.render(
        "verColeccion",
        {
            coleccion,
            publicaciones
        }
    );
}
export async function addPublicacion(
    req,
    res
) {

    await agregarPublicacionAColeccion(
        req.body.coleccionid,
        req.body.publicacionid
    );

    res.redirect(
        "/colecciones/" +
        req.body.coleccionid
    );
}