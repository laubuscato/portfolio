# Portfolio — Laura Buscató

Mi portfolio personal: [laurabuscato.com](https://laurabuscato.com)

Es una web con forma de escritorio de ordenador ("Laura OS"): cada sección es una ventana que se abre desde los iconos del escritorio. En el móvil las ventanas se muestran una debajo de otra.

## Tecnologías

HTML, CSS y JavaScript, sin librerías ni frameworks.

## Qué tiene

- Ventanas que se abren, se cierran, pasan delante al hacer clic y se pueden arrastrar por la barra de título.
- Tres idiomas (español, catalán e inglés).
- Modo claro y oscuro. Se recuerda lo que elige cada visitante con `localStorage`.
- Animación que escribe el título letra a letra.
- Formulario de contacto que se envía con Formspree.
- Diseño adaptado a móvil con media queries.

## Cómo está organizado

```
index.html                Estructura de la web

css/
  variables.css           Colores del modo claro y oscuro, letras y sombra
  base.css                Estilos generales y clases de ayuda
  barra-superior.css      Barra de arriba
  escritorio.css          Escritorio e iconos
  ventanas.css            Marco común de todas las ventanas
  inicio.css              Ventana de inicio
  sobre-mi.css            Ventana "sobre mí"
  proyectos.css           Ventana de proyectos
  experiencia.css         Ventana de experiencia
  contacto.css            Ventana de contacto y píldora del email
  movil.css               Versión para móvil

js/
  traducciones.js         Textos en español, catalán e inglés
  idioma.js               Cambiar de idioma
  tema.js                 Modo claro y oscuro
  reloj.js                Reloj y saludo según la hora
  animaciones.js          Título que se escribe solo y curiosidades
  ventanas.js             Abrir, cerrar, traer delante y arrastrar ventanas
  proyectos.js            Capturas del proyecto destacado
  contacto.js             Formulario y copiar el email
  main.js                 Lo pone todo en marcha al cargar la página

img/                      Imágenes
cv/                       Mi CV en PDF
favicon.svg               Icono de la pestaña
og-image.jpg              Imagen que sale al compartir el enlace
```

## Cómo funciona

- Los textos llevan un atributo `data-i18n` con su clave. Al cambiar de idioma, JavaScript recorre esos elementos y les pone el texto del idioma elegido.
- Las ventanas cerradas tienen el atributo `hidden`. Para traer una ventana delante se cambia su `z-index`.
- Para arrastrar una ventana se usan los eventos `pointerdown`, `pointermove` y `pointerup`. La posición se guarda en porcentaje para que se adapte al tamaño de la pantalla.
- Los colores están en variables CSS (`css/variables.css`). El modo claro cambia esas variables con la clase `claro` en el `body`.
- Los archivos de JavaScript se cargan en orden al final del `index.html`: primero los textos y el idioma, y el último `main.js`, que lo pone todo en marcha.

## Cómo probarlo

Descargar el repositorio y abrir `index.html` en el navegador (o con la extensión Live Server de VS Code).
