// Animación del título

const titulo = document.getElementById("titulo");
const subtitulo = document.getElementById("subtitulo");
let temporizadorTitulo;

// Cursor
const cursor = document.createElement("span");
cursor.className = "cursor";
cursor.setAttribute("aria-hidden", "true");

// "Laura" en color
function pintarTitulo(textoEscrito, frase) {
    const posicionNombre = frase.indexOf("Laura");
    titulo.textContent = "";

    if (textoEscrito.length <= posicionNombre) {
        titulo.append(textoEscrito);
    } else {
        const nombre = document.createElement("span");
        nombre.className = "acento";
        nombre.textContent = textoEscrito.slice(posicionNombre, posicionNombre + 5);
        titulo.append(textoEscrito.slice(0, posicionNombre), nombre, textoEscrito.slice(posicionNombre + 5));
    }
}

function escribirTitulo() {
    clearTimeout(temporizadorTitulo);

    const frase1 = texto("titulo1");
    const frase2 = texto("titulo2");
    let letras = 0;

    titulo.textContent = "";
    subtitulo.textContent = "";

    function escribirLetra() {
        let ultimaLetra;

        if (letras < frase1.length) {
            letras++;
            pintarTitulo(frase1.slice(0, letras), frase1);
            titulo.append(cursor);
            ultimaLetra = frase1[letras - 1];
        } else if (letras < frase1.length + frase2.length) {
            letras++;
            subtitulo.textContent = frase2.slice(0, letras - frase1.length);
            subtitulo.append(cursor);
            ultimaLetra = frase2[letras - frase1.length - 1];
        } else {
            return;
        }

        // Pausa en puntos y comas
        let espera = Math.random() * 70 + 35;
        if (ultimaLetra === "." || ultimaLetra === ",") {
            espera = 220;
        }

        temporizadorTitulo = setTimeout(escribirLetra, espera);
    }

    temporizadorTitulo = setTimeout(escribirLetra, 300);
}
