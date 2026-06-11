
# Fotaza

## Descripción

Fotaza es una aplicación web desarrollada con Node.js, Express, PostgreSQL y Pug que permite compartir fotografías con otros usuarios.

## Funcionalidades implementadas

- Registro e inicio de sesión
- Publicación de contenido y carga de imágenes
- Buscador de publicaciones e imágenes
- Comentarios
- Valoraciones de imágenes
- Sistema de seguidores
- Etiquetas
- Notificaciones
- Mensajería privada
- Función "Me interesa"
- Denuncias de imágenes
- Validación de contenido por parte de un usuario validador
- Colecciones

## Tecnologías utilizadas

- Node.js
- Express
- PostgreSQL
- Pug
- Express Session
- Bcrypt

## Instalación y ejecución

1. Clonar el repositorio
2. Instalar dependencias:

1. Clonar el repositorio
2. Instalar dependencias:
npm install
3. Copiar `.env.example` a `.env` y completar los datos de conexión
4. Inicializar la base de datos:
npm run db:init
5. Ejecutar la aplicación:
npm start