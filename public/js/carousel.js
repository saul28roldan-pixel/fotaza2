

document.querySelectorAll(".carousel").forEach(carousel => {

    const imagenes = carousel.querySelectorAll(".carousel-img");
    const btnPrev = carousel.querySelector(".carousel-prev");
    const btnNext = carousel.querySelector(".carousel-next");

    let actual = 0;

    function mostrar(indice) {
        imagenes.forEach(img => img.classList.remove("activa"));
        imagenes[indice].classList.add("activa");
    }

    btnNext?.addEventListener("click", () => {
        actual++;

        if (actual >= imagenes.length) {
            actual = 0;
        }

        mostrar(actual);
    });

    btnPrev?.addEventListener("click", () => {
        actual--;

        if (actual < 0) {
            actual = imagenes.length - 1;
        }

        mostrar(actual);
    });

});