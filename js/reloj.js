// Reloj de la barra de arriba y saludo de inicio

function actualizarReloj() {
    const ahora = new Date();
    const hora = ahora.getHours();
    const minutos = String(ahora.getMinutes()).padStart(2, "0");
    const dia = diasSemana[idioma][ahora.getDay()];

    document.getElementById("reloj").textContent = `${dia} ${hora}:${minutos}`;

    // El saludo cambia según la hora
    let saludo;

    if (hora >= 6 && hora < 13) {
        saludo = texto("saludoManana");
    } else if (hora >= 13 && hora < 21) {
        saludo = texto("saludoTarde");
    } else {
        saludo = texto("saludoNoche");
    }

    document.getElementById("saludo").textContent = saludo;
}

setInterval(actualizarReloj, 20000);
