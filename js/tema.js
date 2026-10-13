// Modo claro y oscuro

const botonTema = document.getElementById("boton-tema");

// Si no hay nada guardado, uso el modo del sistema
let modoClaro;
const temaGuardado = localStorage.getItem("tema");

if (temaGuardado) {
    modoClaro = temaGuardado === "claro";
} else {
    modoClaro = !window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function actualizarBotonTema() {
    document.body.classList.toggle("claro", modoClaro);

    if (modoClaro) {
        document.getElementById("tema-icono").textContent = "☾";
        document.getElementById("tema-texto").textContent = texto("temaOscuro");
        botonTema.setAttribute("aria-label", texto("cambiarAOscuro"));
    } else {
        document.getElementById("tema-icono").textContent = "☀";
        document.getElementById("tema-texto").textContent = texto("temaClaro");
        botonTema.setAttribute("aria-label", texto("cambiarAClaro"));
    }
}

botonTema.addEventListener("click", function () {
    modoClaro = !modoClaro;
    localStorage.setItem("tema", modoClaro ? "claro" : "oscuro");
    actualizarBotonTema();
});
