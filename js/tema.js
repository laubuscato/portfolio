// Modo claro y oscuro

const botonTema = document.getElementById("boton-tema");

// Tema guardado o el del sistema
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
        botonTema.setAttribute("aria-label", texto("cambiarAOscuro"));
    } else {
        botonTema.setAttribute("aria-label", texto("cambiarAClaro"));
    }
}

botonTema.addEventListener("click", function () {
    modoClaro = !modoClaro;
    localStorage.setItem("tema", modoClaro ? "claro" : "oscuro");
    actualizarBotonTema();
});
