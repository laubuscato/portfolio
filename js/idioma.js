// Idioma de la web (español, catalán o inglés)

// El idioma guardado, el del navegador o, si no lo tengo, inglés
let idioma = localStorage.getItem("idioma");

if (!traducciones[idioma]) {
    const idiomaNavegador = navigator.language.slice(0, 2);

    if (traducciones[idiomaNavegador]) {
        idioma = idiomaNavegador;
    } else {
        idioma = "en";
    }
}

// ---------- Cambiar de idioma ----------

function texto(nombre) {
    return traducciones[idioma][nombre];
}

function cambiarIdioma(nuevoIdioma) {
    idioma = nuevoIdioma;
    localStorage.setItem("idioma", idioma);
    document.documentElement.lang = idioma;

    // Pone el texto a todo lo que tenga data-i18n
    document.querySelectorAll("[data-i18n]").forEach(function (elemento) {
        elemento.textContent = texto(elemento.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (elemento) {
        elemento.setAttribute("aria-label", texto(elemento.dataset.i18nAria));
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (elemento) {
        elemento.title = texto(elemento.dataset.i18nTitle);
    });

    document.querySelectorAll("[data-idioma]").forEach(function (boton) {
        const elegido = boton.dataset.idioma === idioma;
        boton.classList.toggle("activa", elegido);
        boton.setAttribute("aria-pressed", elegido);
    });

    // Textos que se ponen desde otros archivos
    actualizarBotonTema();
    actualizarReloj();
    escribirTitulo();
    reiniciarCuriosidades();
}

document.querySelectorAll("[data-idioma]").forEach(function (boton) {
    boton.addEventListener("click", function () {
        cambiarIdioma(boton.dataset.idioma);
    });
});
