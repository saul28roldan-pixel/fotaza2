# Fotaza

## Descripción

Fotaza es una aplicación web desarrollada con Node.js, Express, PostgreSQL y Pug que permite compartir fotografías con otros usuarios.

## Funcionalidades implementadas

 Registro e inicio de sesión.
 Publicación de contenido.
Carga de imágenes.
 Comentarios.
 Valoraciones de imágenes.
 Sistema de seguidores.
 Etiquetas.
 Notificaciones.
 Mensajería privada.
 Función "Me interesa".
 Denuncias de imágenes.
 Validación de contenido por parte de un usuario validador.

## Tecnologías utilizadas

 Node.js
Express
 PostgreSQL
 Pug
 Express Session

## Instalación

 
 Instalar dependencias:

npm install

 Crear la base de datos PostgreSQL.
 Restaurar la copia de seguridad incluida en el proyecto.
 Configurar el archivo .env.
 

## Variables de entorno

PORT=3000

Configurar además los datos de conexión a PostgreSQL según corresponda.

## Problemas encontrados y soluciones



Se presentaron problemas al eliminar publicaciones debido a las claves foráneas existentes entre publicaciones, imágenes, comentarios, valoraciones y denuncias.

Solución: eliminar primero los registros dependientes antes de eliminar la publicación.

### Gestión de denuncias

Fue necesario impedir modificaciones sobre publicaciones que poseían denuncias activas.

Solución: se verifican las denuncias antes de permitir agregar imágenes o comentarios.

### Sistema de notificaciones

Se implementó un sistema de notificaciones para informar comentarios, valoraciones, seguidores e intereses sobre imágenes.


