# Bongo

Sitio web de Bongo: acompañamiento en casa para personas mayores de 60 años en Bogotá.

Es una página estática, sin instalación ni compilación. Para verla, abre `index.html` en el navegador.

## Archivos

- `index.html`: textos, secciones e ilustraciones. Cada sección empieza con un comentario, por ejemplo `<!-- Plan y precio -->`.
- `css/estilos.css`: colores, letras, tamaños y animaciones.
- `js/recorrido.js`: abre la puerta y pasa de una habitación a otra.
- `js/extras.js`: suma los extras que se eligen sobre las imágenes. Los precios se cambian ahí.

## Pendiente antes de publicar

Busca estos textos en `index.html` y reemplázalos:

- `[TU NÚMERO]`: número de WhatsApp.
- `[TU CORREO]`: correo de contacto.
- `[TUS BARRIOS O LOCALIDADES]`: zonas donde empieza el servicio.
- Precios: son de ejemplo. Al confirmarlos, cámbialos en `js/extras.js` y en el texto de `index.html`, y quita las etiquetas "Precio de ejemplo" y "Precios de ejemplo".
- `href="#contacto"`: los botones llevan a la sección de contacto. El de WhatsApp todavía no abre un chat.
