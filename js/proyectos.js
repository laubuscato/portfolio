// Ventana de proyectos: cambiar la captura de Velaure

const capturaGrande = document.getElementById("captura-grande");
const nombreCaptura = document.getElementById("captura-nombre");
const miniaturas = document.querySelectorAll(".miniatura");

miniaturas.forEach(function (miniatura) {
    miniatura.addEventListener("click", function () {
        capturaGrande.src = miniatura.dataset.captura;

        nombreCaptura.dataset.i18n = miniatura.dataset.nombre;
        nombreCaptura.textContent = texto(miniatura.dataset.nombre);

        miniaturas.forEach(function (otra) {
            otra.classList.toggle("activa", otra === miniatura);
            otra.setAttribute("aria-pressed", otra === miniatura);
        });
    });
});

// ---------- Visor: ver la captura en grande ----------

const visor = document.getElementById("visor");
const visorImagen = document.getElementById("visor-imagen");

// Pone en el visor la captura que se ve ahora en la tarjeta
function actualizarVisor() {
    visorImagen.src = capturaGrande.src;
    visorImagen.alt = "Velaure · " + nombreCaptura.textContent;
}

// Pasa a la captura anterior (-1) o a la siguiente (1)
function cambiarCaptura(paso) {
    const lista = Array.from(miniaturas);
    const actual = lista.findIndex(function (miniatura) {
        return miniatura.classList.contains("activa");
    });
    const nueva = (actual + paso + lista.length) % lista.length;

    lista[nueva].click();
    actualizarVisor();
}

document.getElementById("boton-ampliar").addEventListener("click", function () {
    actualizarVisor();
    visor.showModal();
});

document.getElementById("visor-cerrar").addEventListener("click", function () {
    visor.close();
});

document.getElementById("visor-anterior").addEventListener("click", function () {
    cambiarCaptura(-1);
});

document.getElementById("visor-siguiente").addEventListener("click", function () {
    cambiarCaptura(1);
});

// Si se pulsa fuera de la imagen (en el fondo oscuro), se cierra
visor.addEventListener("click", function (evento) {
    if (evento.target === visor) {
        visor.close();
    }
});

// Con las flechas del teclado también se cambia de captura (Esc ya lo cierra el navegador)
visor.addEventListener("keydown", function (evento) {
    if (evento.key === "ArrowLeft") cambiarCaptura(-1);
    if (evento.key === "ArrowRight") cambiarCaptura(1);
});
