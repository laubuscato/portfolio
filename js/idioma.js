// Idioma

// Idioma guardado, el del navegador o inglés
let idioma = localStorage.getItem("idioma");

if (!traducciones[idioma]) {
    const idiomaNavegador = navigator.language.slice(0, 2);

    if (traducciones[idiomaNavegador]) {
        idioma = idiomaNavegador;
    } else {
        idioma = "en";
    }
}

// ---------- Cambiar idioma ----------

function texto(nombre) {
    return traducciones[idioma][nombre];
}

function cambiarIdioma(nuevoIdioma) {
    idioma = nuevoIdioma;
    localStorage.setItem("idioma", idioma);
    document.documentElement.lang = idioma;

    // Textos con data-i18n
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

    // Textos de otros archivos
    actualizarBotonTema();
    actualizarSaludo();
    escribirTitulo();
}

document.querySelectorAll("[data-idioma]").forEach(function (boton) {
    boton.addEventListener("click", function () {
        cambiarIdioma(boton.dataset.idioma);
    });
});
