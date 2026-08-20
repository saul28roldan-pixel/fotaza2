document.querySelectorAll(".form-valoracion").forEach(form => {

    form.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const select = form.querySelector("select[name='puntaje']");
        const boton = form.querySelector("button[type='submit']");
        const contenedorValoracion = form.closest(".valoracion");

        const puntaje = select.value;

        boton.disabled = true;

        try {
            const respuesta = await fetch(form.action, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({ puntaje })
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                alert(datos.error || "Error al enviar la valoración.");
                return;
            }

            actualizarValoracionEnDOM(contenedorValoracion, datos.valoracion);

            form.remove();

        } catch (error) {
            console.error(error);
            alert("Error al enviar la valoración. Intentá de nuevo.");
        } finally {
            boton.disabled = false;
        }
    });

});

function actualizarValoracionEnDOM(contenedorValoracion, valoracion) {

    const promedioValor = contenedorValoracion.querySelector(".promedio-valor");
    const cantidadValor = contenedorValoracion.querySelector(".cantidad-valor");

    if (promedioValor) {
        promedioValor.textContent = valoracion.promedio;
    }

    if (cantidadValor) {
        cantidadValor.textContent = valoracion.cantidad;
    }
}