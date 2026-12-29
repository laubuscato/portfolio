// Proyectos

const capturaGrande = document.getElementById("captura-grande");
const miniaturas = document.querySelectorAll(".miniatura");

// Captura actual
let nombreCaptura = "capturaPortada";

miniaturas.forEach(function (miniatura) {
    miniatura.addEventListener("click", function () {
        capturaGrande.src = miniatura.dataset.captura;
        nombreCaptura = miniatura.dataset.nombre;
        capturaGrande.alt = "Velaure · " + texto(nombreCaptura);

        miniaturas.forEach(function (otra) {
            otra.classList.toggle("activa", otra === miniatura);
            otra.setAttribute("aria-pressed", otra === miniatura);
        });
    });
});

// ---------- Visor ----------

const visor = document.getElementById("visor");
const visorImagen = document.getElementById("visor-imagen");

function actualizarVisor() {
    visorImagen.src = capturaGrande.src;
    visorImagen.alt = "Velaure · " + texto(nombreCaptura);
}

// Anterior (-1) o siguiente (1)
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

// Cerrar al pulsar fuera
visor.addEventListener("click", function (evento) {
    if (evento.target === visor) {
        visor.close();
    }
});

// Flechas del teclado
visor.addEventListener("keydown", function (evento) {
    if (evento.key === "ArrowLeft") {
        cambiarCaptura(-1);
    }
    if (evento.key === "ArrowRight") {
        cambiarCaptura(1);
    }
});
