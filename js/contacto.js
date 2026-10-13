// Formulario de contacto y copiar el email

// ---------- Formulario (se envía con Formspree) ----------

const formulario = document.getElementById("formulario");
const botonEnviar = document.getElementById("boton-enviar");
const mensajeError = document.getElementById("formulario-error");
const mensajeOk = document.getElementById("formulario-ok");

formulario.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    botonEnviar.disabled = true;
    botonEnviar.textContent = texto("enviando");
    mensajeError.hidden = true;

    try {
        const respuesta = await fetch(formulario.action, {
            method: "POST",
            body: new FormData(formulario),
            headers: { Accept: "application/json" },
        });

        if (respuesta.ok) {
            formulario.reset();
            formulario.hidden = true;
            mensajeOk.hidden = false;
        } else {
            mensajeError.hidden = false;
        }
    } catch (error) {
        mensajeError.hidden = false;
    }

    botonEnviar.disabled = false;
    botonEnviar.textContent = texto("botonEnviar");
});

document.getElementById("boton-ok").addEventListener("click", function () {
    mensajeOk.hidden = true;
    formulario.hidden = false;
});

// ---------- Copiar el email (píldora de abajo a la derecha) ----------

const avisoCopiado = document.getElementById("aviso-copiado");
let temporizadorAviso;

// En el móvil (o sin https) navigator.clipboard puede no existir,
// así que si falla se copia con un textarea escondido
function copiarTexto(texto) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(texto);
    }

    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.setAttribute("readonly", "");
    campo.style.position = "fixed";
    campo.style.opacity = "0";
    document.body.appendChild(campo);
    campo.select();
    document.execCommand("copy");
    campo.remove();
    return Promise.resolve();
}

document.getElementById("copiar-email").addEventListener("click", function () {
    copiarTexto("laubuscato@gmail.com").finally(function () {
        avisoCopiado.hidden = false;

        clearTimeout(temporizadorAviso);
        temporizadorAviso = setTimeout(function () {
            avisoCopiado.hidden = true;
        }, 2000);
    });
});
