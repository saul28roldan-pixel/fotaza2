document.querySelectorAll(".form-comentario").forEach(form => {

    form.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const textarea = form.querySelector("textarea[name='texto']");
        const boton = form.querySelector("button[type='submit']");
        const contenedor = form.closest(".comentarios-contenedor");

        const texto = textarea.value.trim();

        if (!texto) {
            return;
        }

        boton.disabled = true;

        try {
            const respuesta = await fetch(form.action, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({ texto })
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                alert(datos.error || "Error al publicar el comentario.");
                return;
            }

            agregarComentarioAlDOM(contenedor, datos.comentario);
            form.reset();

        } catch (error) {
            console.error(error);
            alert("Error al publicar el comentario. Intentá de nuevo.");
        } finally {
            boton.disabled = false;
        }
    });

});

function agregarComentarioAlDOM(contenedor, comentario) {

    const sinComentarios = contenedor.querySelector(".sin-comentarios");
    if (sinComentarios) {
        sinComentarios.remove();
    }

    const divComentario = document.createElement("div");
    divComentario.classList.add("comentario");

    const parrafo = document.createElement("p");

    const nombreFuerte = document.createElement("strong");
    nombreFuerte.textContent = `${comentario.nombre}:`;

    parrafo.appendChild(nombreFuerte);
    parrafo.append(` ${comentario.texto}`);

    divComentario.appendChild(parrafo);

    const form = contenedor.querySelector(".form-comentario");

    if (form) {
        form.insertAdjacentElement("beforebegin", divComentario);
    } else {
        contenedor.appendChild(divComentario);
    }
}