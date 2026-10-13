// Animaciones de texto: título de inicio y curiosidades

// ---------- Título de inicio ----------

const lineaTitulo1 = document.getElementById("titulo-linea-1");
const lineaTitulo2 = document.getElementById("titulo-linea-2");
let temporizadorTitulo;

// Pone "Laura." en color mientras se escribe
function pintarPrimeraLinea(textoEscrito, frase) {
    const posicionNombre = frase.indexOf("Laura");
    lineaTitulo1.textContent = "";

    if (textoEscrito.length <= posicionNombre) {
        lineaTitulo1.append(textoEscrito);
    } else {
        const nombre = document.createElement("em");
        nombre.className = "resaltado";
        nombre.textContent = textoEscrito.slice(posicionNombre);
        lineaTitulo1.append(textoEscrito.slice(0, posicionNombre), nombre);
    }
}

function ponerCursor(linea) {
    const cursorAnterior = document.querySelector(".titulo .cursor");
    if (cursorAnterior) {
        cursorAnterior.remove();
    }

    const cursor = document.createElement("span");
    cursor.className = "cursor";
    cursor.setAttribute("aria-hidden", "true");
    linea.append(cursor);
}

function escribirTitulo() {
    clearTimeout(temporizadorTitulo);

    const frase1 = texto("titulo1");
    const frase2 = texto("titulo2");
    let letras = 0;

    lineaTitulo1.textContent = "";
    lineaTitulo2.textContent = "";

    function escribirLetra() {
        let ultimaLetra;

        if (letras < frase1.length) {
            letras++;
            pintarPrimeraLinea(frase1.slice(0, letras), frase1);
            ponerCursor(lineaTitulo1);
            ultimaLetra = frase1[letras - 1];
        } else if (letras < frase1.length + frase2.length) {
            letras++;
            const letrasLinea2 = letras - frase1.length;
            lineaTitulo2.textContent = frase2.slice(0, letrasLinea2);
            ponerCursor(lineaTitulo2);
            ultimaLetra = frase2[letrasLinea2 - 1];
        } else {
            return;
        }

        // Pausa más larga después de un punto o una coma
        let espera = Math.random() * 70 + 35;
        if (ultimaLetra === "." || ultimaLetra === ",") {
            espera = 220;
        }

        temporizadorTitulo = setTimeout(escribirLetra, espera);
    }

    temporizadorTitulo = setTimeout(escribirLetra, 50);
}

// ---------- Curiosidades de "sobre mí" ----------

const lineaCuriosidad = document.getElementById("curiosidad");
let temporizadorCuriosidad;
let numeroCuriosidad = 0;

function reiniciarCuriosidades() {
    clearTimeout(temporizadorCuriosidad);
    lineaCuriosidad.textContent = "";
    escribirCuriosidad();
}

function escribirCuriosidad() {
    const lista = curiosidades[idioma];
    const frase = lista[numeroCuriosidad % lista.length];
    const escrito = lineaCuriosidad.textContent;

    if (escrito.length < frase.length) {
        lineaCuriosidad.textContent = frase.slice(0, escrito.length + 1);
        temporizadorCuriosidad = setTimeout(escribirCuriosidad, Math.random() * 60 + 40);
    } else {
        temporizadorCuriosidad = setTimeout(borrarCuriosidad, 1500);
    }
}

function borrarCuriosidad() {
    const escrito = lineaCuriosidad.textContent;

    if (escrito.length > 0) {
        lineaCuriosidad.textContent = escrito.slice(0, -1);
        temporizadorCuriosidad = setTimeout(borrarCuriosidad, 25);
    } else {
        numeroCuriosidad++;
        temporizadorCuriosidad = setTimeout(escribirCuriosidad, 200);
    }
}
