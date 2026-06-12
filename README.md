# Fotaza 

Proyecto desarrollado para la materia Programación Web II.

## Descripción

Fotaza  es una plataforma web para compartir fotografías donde los usuarios pueden publicar imágenes, comentar, valorar contenido, seguir a otros usuarios, intercambiar mensajes privados y organizar publicaciones en colecciones personales.

La aplicación fue desarrollada utilizando Node.js, Express, PostgreSQL y Pug siguiendo una arquitectura MVC.

---



# Repositorio GitHub

https://github.com/saul28roldan-pixel/fotazza.git



# Aplicación en Producción

https://fotazza-production.up.railway.app/publicaciones


# Tecnologías Utilizadas

- Node.js
- Express.js
- PostgreSQL
- Pug
- Express Session
- Multer
- CSS



# Funcionalidades Implementadas

## Sistema de autenticación

- Registro de usuarios
- Inicio de sesión
- Cierre de sesión
- Control de sesiones

## Publicaciones

- Crear publicaciones
- Editar publicaciones
- Visualizar publicaciones
- Buscador de publicaciones

## Gestión de imágenes

- Subida de imágenes mediante Multer
- Asociación de imágenes a publicaciones

## Comentarios

- Crear comentarios
- Visualizar comentarios
- Denunciar comentarios

## Valoraciones

- Puntuar imágenes
- Cálculo automático de promedio
- Conteo de valoraciones

## Seguidores

- Seguir usuarios
- Dejar de seguir usuarios
- Visualizar seguidores y seguidos

## Denuncias

- Denunciar imágenes
- Denunciar comentarios
- Gestionado por usuario validador

## Mensajería privada

- Envío de mensajes entre usuarios
- Visualización de conversaciones

## Notificaciones

- Notificaciones por comentarios
- Notificaciones por valoraciones
- Notificaciones por seguidores
- Marcado de notificaciones leídas

## Colecciones

- Crear colecciones
- Guardar publicaciones favoritas
- Organizar contenido personal

---

# Arquitectura del Proyecto

La aplicación fue desarrollada utilizando el patrón MVC.

```text
controllers/
models/
routes/
views/
public/
db/
```

## Controllers

Implementan la lógica de negocio.

## Models

Gestionan el acceso a PostgreSQL.

## Routes

Definen las rutas de la aplicación.

## Views

Renderizadas mediante Pug.

## Public

Archivos estáticos e imágenes.

---

# Dependencias Destacadas

## Multer

Utilizado para la carga y almacenamiento de imágenes de las publicaciones.

Permite:

- Recibir archivos desde formularios.
- Validar imágenes.
- Guardar archivos en el servidor.
- Asociar imágenes a publicaciones.

## Express Session

Utilizado para:

- Mantener usuarios autenticados.
- Gestionar sesiones.
- Restringir acceso a funcionalidades privadas.

## PostgreSQL

Motor de base de datos utilizado para almacenar:

- Usuarios
- Publicaciones
- Imágenes
- Etiquetas
- Comentarios
- Valoraciones
- Denuncias
- Seguidores
- Mensajes
- Notificaciones
- Colecciones

## Pug

Motor de plantillas utilizado para renderizar completamente las vistas desde el servidor.

---

# Modelo de Datos

La base de datos utiliza PostgreSQL.

Entidades principales:

- Usuarios
- Publicaciones
- Imágenes
- Etiquetas
- Comentarios
- Valoraciones
- Denuncias
- Seguidores
- Mensajes
- Notificaciones
- Colecciones

Relaciones implementadas:

- Usuario → Publicaciones
- Publicación → Imágenes
- Publicación ↔ Etiquetas
- Usuario → Comentarios
- Usuario → Valoraciones
- Usuario ↔ Seguidores
- Usuario ↔ Mensajes
- Usuario → Notificaciones
- Usuario → Colecciones
- Colección ↔ Publicaciones

La base de datos implementa:

- Claves primarias.
- Claves foráneas.
- Relaciones muchos a muchos.

# Usuarios de Prueba

## Usuario

Nombre:
Juan Pérez

Email:
juan@fotaza.com

Contraseña:
juan123

---

## Usuario

Nombre:
María González

Email:
maria@fotaza.com

Contraseña:
maria123

---

## Usuario

Nombre:
Carlos López

Email:
carlos@fotaza.com

Contraseña:
carlos123

---

## Usuario Validador

Nombre:
Admin Validador

Email:
validador@fotaza.com

Contraseña:
admin123

Rol:
Validador de contenido

---

## Usuario Validador

Nombre:
Saul Salvador Roldan Mendoza

Email:
saul28roldan@gmail.com

Contraseña:
123

Rol:
Validador de contenido




# Instalación




## Instalar dependencias

```bash
npm install
```

## Configurar variables de entorno

Copiar:

```bash
.env.example
```

y completar los valores correspondientes.

## Inicializar base de datos

```bash
npm run db:init
```

El script ejecuta:

```bash
db/init.sql
```

## Iniciar servidor

```bash
npm start
```

La aplicación quedará disponible en:

```bash
http://localhost:3000
```

---

# Buenas Prácticas Implementadas

- Arquitectura MVC.
- Uso de variables de entorno.
- Renderizado del lado del servidor.
- Gestión de sesiones.
- Subida de imágenes mediante Multer.
- Integridad referencial en PostgreSQL.
- Separación de responsabilidades.
- Organización modular del código.
- Uso de GitHub para control de versiones.
- Despliegue en Railway.

---

# Problemas Encontrados y Soluciones

## Gestión de imágenes

Problema:

Subida y almacenamiento de archivos enviados por formularios.

Solución:

Implementación de Multer para gestionar y almacenar imágenes de forma segura.

## Gestión de sesiones

Problema:

Mantener autenticados a los usuarios entre solicitudes.

Solución:

Uso de Express Session para administrar sesiones.

## Relaciones complejas en base de datos

Problema:

Modelar seguidores, colecciones, notificaciones y mensajes.

Solución:

Diseño relacional utilizando claves foráneas y tablas intermedias.



