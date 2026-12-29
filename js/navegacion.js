// Menú: marcar la sección activa

const enlacesMenu = document.querySelectorAll(".menu-enlace[href^='#']");
const secciones = document.querySelectorAll("#inicio, #proyectos, #experiencia, #contacto");

function marcarEnlace(id) {
    enlacesMenu.forEach(function (enlace) {
        enlace.classList.toggle("activo", enlace.getAttribute("href") === "#" + id);
    });
}

// Mira qué sección está en el centro de la pantalla
const observador = new IntersectionObserver(
    function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                marcarEnlace(entrada.target.id);
            }
        });
    },
    { rootMargin: "-45% 0px -50% 0px" }
);

secciones.forEach(function (seccion) {
    observador.observe(seccion);
});
