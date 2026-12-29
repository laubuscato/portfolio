// Saludo según la hora

function actualizarSaludo() {
    const hora = new Date().getHours();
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
