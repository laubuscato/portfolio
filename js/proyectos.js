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
