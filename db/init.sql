--
-- PostgreSQL database dump
--



-- Dumped from database version 18.3
-- Dumped by pg_dump version 18.3

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: colecciones; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.colecciones (
    id integer NOT NULL,
    usuarioid integer NOT NULL,
    nombre character varying(100) NOT NULL
);


ALTER TABLE public.colecciones OWNER TO postgres;

--
-- Name: colecciones_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.colecciones_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.colecciones_id_seq OWNER TO postgres;

--
-- Name: colecciones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.colecciones_id_seq OWNED BY public.colecciones.id;


--
-- Name: colecciones_publicaciones; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.colecciones_publicaciones (
    coleccionid integer NOT NULL,
    publicacionid integer NOT NULL
);


ALTER TABLE public.colecciones_publicaciones OWNER TO postgres;

--
-- Name: comentarios; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.comentarios (
    id integer NOT NULL,
    texto text,
    usuarioid integer,
    imagenid integer
);


ALTER TABLE public.comentarios OWNER TO postgres;

--
-- Name: comentarios_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.comentarios_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.comentarios_id_seq OWNER TO postgres;

--
-- Name: comentarios_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.comentarios_id_seq OWNED BY public.comentarios.id;


--
-- Name: denuncias; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.denuncias (
    id integer NOT NULL,
    usuarioid integer NOT NULL,
    imagenid integer,
    motivo character varying(100) NOT NULL,
    descripcion text NOT NULL,
    comentarioid integer
);


ALTER TABLE public.denuncias OWNER TO postgres;

--
-- Name: denuncias_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.denuncias_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.denuncias_id_seq OWNER TO postgres;

--
-- Name: denuncias_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.denuncias_id_seq OWNED BY public.denuncias.id;


--
-- Name: etiquetas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.etiquetas (
    id integer NOT NULL,
    nombre character varying(100)
);


ALTER TABLE public.etiquetas OWNER TO postgres;

--
-- Name: etiquetas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.etiquetas_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.etiquetas_id_seq OWNER TO postgres;

--
-- Name: etiquetas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.etiquetas_id_seq OWNED BY public.etiquetas.id;


--
-- Name: imagenes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.imagenes (
    id integer NOT NULL,
    ruta character varying(300),
    publicacionid integer
);


ALTER TABLE public.imagenes OWNER TO postgres;

--
-- Name: imagenes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.imagenes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.imagenes_id_seq OWNER TO postgres;

--
-- Name: imagenes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.imagenes_id_seq OWNED BY public.imagenes.id;


--
-- Name: mensajes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.mensajes (
    id integer NOT NULL,
    remitenteid integer,
    destinatarioid integer,
    texto text,
    fecha timestamp without time zone DEFAULT now()
);


ALTER TABLE public.mensajes OWNER TO postgres;

--
-- Name: mensajes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.mensajes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.mensajes_id_seq OWNER TO postgres;

--
-- Name: mensajes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.mensajes_id_seq OWNED BY public.mensajes.id;


--
-- Name: notificaciones; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.notificaciones (
    id integer NOT NULL,
    usuarioid integer NOT NULL,
    mensaje text NOT NULL,
    leida boolean DEFAULT false,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.notificaciones OWNER TO postgres;

--
-- Name: notificaciones_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.notificaciones_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.notificaciones_id_seq OWNER TO postgres;

--
-- Name: notificaciones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.notificaciones_id_seq OWNED BY public.notificaciones.id;


--
-- Name: publicaciones; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.publicaciones (
    id integer NOT NULL,
    titulo character varying(200),
    descripcion text,
    usuarioid integer
);


ALTER TABLE public.publicaciones OWNER TO postgres;

--
-- Name: publicaciones_etiquetas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.publicaciones_etiquetas (
    id integer NOT NULL,
    publicacionid integer,
    etiquetaid integer
);


ALTER TABLE public.publicaciones_etiquetas OWNER TO postgres;

--
-- Name: publicaciones_etiquetas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.publicaciones_etiquetas_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.publicaciones_etiquetas_id_seq OWNER TO postgres;

--
-- Name: publicaciones_etiquetas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.publicaciones_etiquetas_id_seq OWNED BY public.publicaciones_etiquetas.id;


--
-- Name: publicaciones_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.publicaciones_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.publicaciones_id_seq OWNER TO postgres;

--
-- Name: publicaciones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.publicaciones_id_seq OWNED BY public.publicaciones.id;


--
-- Name: seguidores; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.seguidores (
    id integer NOT NULL,
    seguidorid integer,
    seguidoid integer
);


ALTER TABLE public.seguidores OWNER TO postgres;

--
-- Name: seguidores_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.seguidores_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.seguidores_id_seq OWNER TO postgres;

--
-- Name: seguidores_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.seguidores_id_seq OWNED BY public.seguidores.id;


--
-- Name: usuarios; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuarios (
    id integer NOT NULL,
    nombre character varying(100),
    apellido character varying(100),
    email character varying(100),
    contrasena character varying(255),
    rol character varying(255),
    publicacionesbajadas integer DEFAULT 0,
    activo boolean DEFAULT true
);


ALTER TABLE public.usuarios OWNER TO postgres;

--
-- Name: usuarios_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.usuarios_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.usuarios_id_seq OWNER TO postgres;

--
-- Name: usuarios_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuarios_id_seq OWNED BY public.usuarios.id;


--
-- Name: valoraciones; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.valoraciones (
    id integer NOT NULL,
    puntaje integer,
    usuarioid integer,
    imagenid integer
);


ALTER TABLE public.valoraciones OWNER TO postgres;

--
-- Name: valoraciones_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.valoraciones_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.valoraciones_id_seq OWNER TO postgres;

--
-- Name: valoraciones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.valoraciones_id_seq OWNED BY public.valoraciones.id;


--
-- Name: colecciones id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.colecciones ALTER COLUMN id SET DEFAULT nextval('public.colecciones_id_seq'::regclass);


--
-- Name: comentarios id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.comentarios ALTER COLUMN id SET DEFAULT nextval('public.comentarios_id_seq'::regclass);


--
-- Name: denuncias id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.denuncias ALTER COLUMN id SET DEFAULT nextval('public.denuncias_id_seq'::regclass);


--
-- Name: etiquetas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.etiquetas ALTER COLUMN id SET DEFAULT nextval('public.etiquetas_id_seq'::regclass);


--
-- Name: imagenes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.imagenes ALTER COLUMN id SET DEFAULT nextval('public.imagenes_id_seq'::regclass);


--
-- Name: mensajes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.mensajes ALTER COLUMN id SET DEFAULT nextval('public.mensajes_id_seq'::regclass);


--
-- Name: notificaciones id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.notificaciones ALTER COLUMN id SET DEFAULT nextval('public.notificaciones_id_seq'::regclass);


--
-- Name: publicaciones id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.publicaciones ALTER COLUMN id SET DEFAULT nextval('public.publicaciones_id_seq'::regclass);


--
-- Name: publicaciones_etiquetas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.publicaciones_etiquetas ALTER COLUMN id SET DEFAULT nextval('public.publicaciones_etiquetas_id_seq'::regclass);


--
-- Name: seguidores id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.seguidores ALTER COLUMN id SET DEFAULT nextval('public.seguidores_id_seq'::regclass);


--
-- Name: usuarios id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios ALTER COLUMN id SET DEFAULT nextval('public.usuarios_id_seq'::regclass);


--
-- Name: valoraciones id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.valoraciones ALTER COLUMN id SET DEFAULT nextval('public.valoraciones_id_seq'::regclass);


--
-- Name: colecciones colecciones_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.colecciones
    ADD CONSTRAINT colecciones_pkey PRIMARY KEY (id);


--
-- Name: colecciones_publicaciones colecciones_publicaciones_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.colecciones_publicaciones
    ADD CONSTRAINT colecciones_publicaciones_pkey PRIMARY KEY (coleccionid, publicacionid);


--
-- Name: comentarios comentarios_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.comentarios
    ADD CONSTRAINT comentarios_pkey PRIMARY KEY (id);


--
-- Name: denuncias denuncias_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.denuncias
    ADD CONSTRAINT denuncias_pkey PRIMARY KEY (id);


--
-- Name: etiquetas etiquetas_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.etiquetas
    ADD CONSTRAINT etiquetas_pkey PRIMARY KEY (id);


--
-- Name: imagenes imagenes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.imagenes
    ADD CONSTRAINT imagenes_pkey PRIMARY KEY (id);


--
-- Name: mensajes mensajes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.mensajes
    ADD CONSTRAINT mensajes_pkey PRIMARY KEY (id);


--
-- Name: notificaciones notificaciones_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.notificaciones
    ADD CONSTRAINT notificaciones_pkey PRIMARY KEY (id);


--
-- Name: publicaciones_etiquetas publicaciones_etiquetas_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.publicaciones_etiquetas
    ADD CONSTRAINT publicaciones_etiquetas_pkey PRIMARY KEY (id);


--
-- Name: publicaciones publicaciones_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.publicaciones
    ADD CONSTRAINT publicaciones_pkey PRIMARY KEY (id);


--
-- Name: seguidores seguidores_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.seguidores
    ADD CONSTRAINT seguidores_pkey PRIMARY KEY (id);


--
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id);


--
-- Name: valoraciones valoraciones_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.valoraciones
    ADD CONSTRAINT valoraciones_pkey PRIMARY KEY (id);


--
-- Name: colecciones_publicaciones colecciones_publicaciones_coleccionid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.colecciones_publicaciones
    ADD CONSTRAINT colecciones_publicaciones_coleccionid_fkey FOREIGN KEY (coleccionid) REFERENCES public.colecciones(id);


--
-- Name: colecciones_publicaciones colecciones_publicaciones_publicacionid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.colecciones_publicaciones
    ADD CONSTRAINT colecciones_publicaciones_publicacionid_fkey FOREIGN KEY (publicacionid) REFERENCES public.publicaciones(id);


--
-- Name: colecciones colecciones_usuarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.colecciones
    ADD CONSTRAINT colecciones_usuarioid_fkey FOREIGN KEY (usuarioid) REFERENCES public.usuarios(id);


--
-- Name: comentarios comentarios_imagenid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.comentarios
    ADD CONSTRAINT comentarios_imagenid_fkey FOREIGN KEY (imagenid) REFERENCES public.imagenes(id);


--
-- Name: comentarios comentarios_usuarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.comentarios
    ADD CONSTRAINT comentarios_usuarioid_fkey FOREIGN KEY (usuarioid) REFERENCES public.usuarios(id);


--
-- Name: denuncias denuncias_comentarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.denuncias
    ADD CONSTRAINT denuncias_comentarioid_fkey FOREIGN KEY (comentarioid) REFERENCES public.comentarios(id);


--
-- Name: denuncias denuncias_imagenid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.denuncias
    ADD CONSTRAINT denuncias_imagenid_fkey FOREIGN KEY (imagenid) REFERENCES public.imagenes(id);


--
-- Name: denuncias denuncias_usuarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.denuncias
    ADD CONSTRAINT denuncias_usuarioid_fkey FOREIGN KEY (usuarioid) REFERENCES public.usuarios(id);


--
-- Name: imagenes imagenes_publicacionid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.imagenes
    ADD CONSTRAINT imagenes_publicacionid_fkey FOREIGN KEY (publicacionid) REFERENCES public.publicaciones(id);


--
-- Name: mensajes mensajes_destinatarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.mensajes
    ADD CONSTRAINT mensajes_destinatarioid_fkey FOREIGN KEY (destinatarioid) REFERENCES public.usuarios(id);


--
-- Name: mensajes mensajes_remitenteid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.mensajes
    ADD CONSTRAINT mensajes_remitenteid_fkey FOREIGN KEY (remitenteid) REFERENCES public.usuarios(id);


--
-- Name: notificaciones notificaciones_usuarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.notificaciones
    ADD CONSTRAINT notificaciones_usuarioid_fkey FOREIGN KEY (usuarioid) REFERENCES public.usuarios(id);


--
-- Name: publicaciones_etiquetas publicaciones_etiquetas_etiquetaid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.publicaciones_etiquetas
    ADD CONSTRAINT publicaciones_etiquetas_etiquetaid_fkey FOREIGN KEY (etiquetaid) REFERENCES public.etiquetas(id);


--
-- Name: publicaciones_etiquetas publicaciones_etiquetas_publicacionid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.publicaciones_etiquetas
    ADD CONSTRAINT publicaciones_etiquetas_publicacionid_fkey FOREIGN KEY (publicacionid) REFERENCES public.publicaciones(id);


--
-- Name: publicaciones publicaciones_usuarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.publicaciones
    ADD CONSTRAINT publicaciones_usuarioid_fkey FOREIGN KEY (usuarioid) REFERENCES public.usuarios(id);


--
-- Name: seguidores seguidores_seguidoid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.seguidores
    ADD CONSTRAINT seguidores_seguidoid_fkey FOREIGN KEY (seguidoid) REFERENCES public.usuarios(id);


--
-- Name: seguidores seguidores_seguidorid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.seguidores
    ADD CONSTRAINT seguidores_seguidorid_fkey FOREIGN KEY (seguidorid) REFERENCES public.usuarios(id);


--
-- Name: valoraciones valoraciones_imagenid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.valoraciones
    ADD CONSTRAINT valoraciones_imagenid_fkey FOREIGN KEY (imagenid) REFERENCES public.imagenes(id);


--
-- Name: valoraciones valoraciones_usuarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.valoraciones
    ADD CONSTRAINT valoraciones_usuarioid_fkey FOREIGN KEY (usuarioid) REFERENCES public.usuarios(id);






-- DATOS DE PRUEBA
-- usuario123 / validador123 (hasheadas con bcrypt)

INSERT INTO public.usuarios (nombre, apellido, email, contrasena, rol, publicacionesbajadas, activo) VALUES
('Juan', 'Pérez', 'juan@fotaza.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'usuario', 0, true),
('María', 'González', 'maria@fotaza.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'usuario', 0, true),
('Carlos', 'López', 'carlos@fotaza.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'usuario', 0, true),
('Admin', 'Validador', 'validador@fotaza.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'validador', 0, true);

INSERT INTO public.etiquetas (nombre) VALUES
('Naturaleza'), ('Animales'), ('Paisajes'), ('Retratos'),
('Arquitectura'), ('Deportes'), ('Comida'), ('Viajes');

INSERT INTO public.publicaciones (titulo, descripcion, usuarioid) VALUES
('Mi perro en el parque', 'Fotos de mi perro jugando en el parque', 1),
('Atardecer en la playa', 'Un hermoso atardecer que capturé', 1),
('Gato durmiendo', 'Mi gato en sus lugares favoritos', 2);

INSERT INTO public.imagenes (ruta, publicacionid) VALUES
('/imagenes/perrito.jpg', 1),
('/imagenes/paisaje.png', 2),
('/imagenes/homero.jpg', 3);

INSERT INTO public.publicaciones_etiquetas (publicacionid, etiquetaid) VALUES
(1, 2), (2, 3), (3, 2);

INSERT INTO public.seguidores (seguidorid, seguidoid) VALUES
(1, 2), (2, 1);

INSERT INTO public.comentarios (texto, usuarioid, imagenid) VALUES
('Qué hermoso perro!', 2, 1),
('Precioso atardecer', 1, 2);

INSERT INTO public.valoraciones (puntaje, usuarioid, imagenid) VALUES
(5, 2, 1), (4, 1, 2);

SELECT setval('public.usuarios_id_seq', (SELECT MAX(id) FROM public.usuarios));
SELECT setval('public.publicaciones_id_seq', (SELECT MAX(id) FROM public.publicaciones));
SELECT setval('public.imagenes_id_seq', (SELECT MAX(id) FROM public.imagenes));
SELECT setval('public.etiquetas_id_seq', (SELECT MAX(id) FROM public.etiquetas));
SELECT setval('public.publicaciones_etiquetas_id_seq', (SELECT MAX(id) FROM public.publicaciones_etiquetas));
SELECT setval('public.comentarios_id_seq', (SELECT MAX(id) FROM public.comentarios));
SELECT setval('public.valoraciones_id_seq', (SELECT MAX(id) FROM public.valoraciones));
SELECT setval('public.seguidores_id_seq', (SELECT MAX(id) FROM public.seguidores));