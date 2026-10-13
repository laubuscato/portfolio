// Ventanas: abrir, cerrar, traer delante y arrastrar

const escritorio = document.getElementById("escritorio");

const pantallaMovil = window.matchMedia("(max-width: 900px)");

// Posición inicial de las ventanas que salen al entrar (en %)
const posiciones = {
    "inicio":   { x: 8, y: 15.5 },
    "sobre-mi": { x: 62.5, y: 3 },
};

// Estas se abren siempre en el centro de la pantalla
const ventanasCentradas = ["proyectos", "experiencia", "contacto"];

// Ventanas abiertas. La última es la que está delante
let ordenVentanas = ["sobre-mi", "inicio"];

// ---------- Posición y capas ----------

function colocarVentanas() {
    for (const id in posiciones) {
        const ventana = document.getElementById(id);
        // Nunca más a la izquierda de 130px para no tapar los iconos
        ventana.style.left = "max(" + posiciones[id].x + "%, 130px)";
        ventana.style.top = posiciones[id].y + "%";
    }
}

function centrarVentana(ventana) {
    const izquierda = (escritorio.clientWidth - ventana.offsetWidth) / 2;
    const arriba = (escritorio.clientHeight - ventana.offsetHeight) / 2;

    posiciones[ventana.id] = {
        x: (Math.max(izquierda, 0) / escritorio.clientWidth) * 100,
        y: (Math.max(arriba, 0) / escritorio.clientHeight) * 100,
    };

    ventana.style.left = posiciones[ventana.id].x + "%";
    ventana.style.top = posiciones[ventana.id].y + "%";
}

function actualizarCapas() {
    ordenVentanas.forEach(function (id, posicion) {
        document.getElementById(id).style.zIndex = 10 + posicion;
    });
}

function traerDelante(id) {
    ordenVentanas = ordenVentanas.filter(function (otra) {
        return otra !== id;
    });
    ordenVentanas.push(id);
    actualizarCapas();
}

// ---------- Abrir y cerrar ----------

function abrirVentana(id) {
    const ventana = document.getElementById(id);

    // En el móvil todas están abiertas, solo baja hasta ella
    if (pantallaMovil.matches) {
        ventana.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
    }

    // Si estaba cerrada y es de las centradas, se coloca en el centro
    const estabaCerrada = ventana.hidden;
    ventana.hidden = false;

    if (estabaCerrada && ventanasCentradas.includes(id)) {
        centrarVentana(ventana);
    }

    traerDelante(id);
}

function cerrarVentana(id) {
    document.getElementById(id).hidden = true;
    ordenVentanas = ordenVentanas.filter(function (otra) {
        return otra !== id;
    });
}

document.querySelectorAll("[data-abrir]").forEach(function (boton) {
    boton.addEventListener("click", function () {
        abrirVentana(boton.dataset.abrir);
    });
});

document.querySelectorAll("[data-cerrar]").forEach(function (boton) {
    boton.addEventListener("click", function () {
        cerrarVentana(boton.dataset.cerrar);
    });
});

document.querySelectorAll(".ventana").forEach(function (ventana) {
    ventana.addEventListener("pointerdown", function () {
        if (!pantallaMovil.matches) {
            traerDelante(ventana.id);
        }
    });
});

// ---------- Arrastrar por la barra de título ----------

let arrastre = null;

document.querySelectorAll(".ventana-barra").forEach(function (barra) {

    barra.addEventListener("pointerdown", function (evento) {
        if (pantallaMovil.matches || evento.button !== 0 || evento.target.closest("button")) {
            return;
        }

        const ventana = barra.parentElement;
        const caja = ventana.getBoundingClientRect();

        // Dónde se ha cogido la ventana, para que no salte al moverla
        arrastre = {
            ventana: ventana,
            distanciaX: evento.clientX - caja.left,
            distanciaY: evento.clientY - caja.top,
        };

        barra.setPointerCapture(evento.pointerId);
    });

    barra.addEventListener("pointermove", function (evento) {
        if (!arrastre) {
            return;
        }

        const cajaEscritorio = escritorio.getBoundingClientRect();
        const anchoVentana = arrastre.ventana.offsetWidth;

        let izquierda = evento.clientX - cajaEscritorio.left - arrastre.distanciaX;
        let arriba = evento.clientY - cajaEscritorio.top - arrastre.distanciaY;

        // Que no se salga del escritorio
        izquierda = Math.min(Math.max(izquierda, 0), cajaEscritorio.width - anchoVentana);
        arriba = Math.min(Math.max(arriba, 0), cajaEscritorio.height - 60);

        const id = arrastre.ventana.id;
        posiciones[id] = {
            x: (izquierda / cajaEscritorio.width) * 100,
            y: (arriba / cajaEscritorio.height) * 100,
        };

        arrastre.ventana.style.left = posiciones[id].x + "%";
        arrastre.ventana.style.top = posiciones[id].y + "%";
    });

    barra.addEventListener("pointerup", function () {
        arrastre = null;
    });

    barra.addEventListener("pointercancel", function () {
        arrastre = null;
    });
});
