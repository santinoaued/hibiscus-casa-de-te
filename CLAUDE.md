# Hibiscus Casa de Té (propuesta de Raudo Estudio)

Sitio estático de una página, sin frameworks ni build.

- `index.html`, `css/styles.css`, `js/main.js`. Imágenes en `img/` (WebP), créditos en `img/CREDITOS.md` y en el pie de la página.
- Preview: `npm run dev` (o `node server.mjs`) sirve en http://localhost:4332 y recarga el navegador al guardar. Sin dependencias, Node 20.11+.
- El número de WhatsApp está en una sola constante, `WHATSAPP` al principio de `js/main.js`. Los enlaces con `data-wa` caen a `tel:` sin JS y se convierten en enlaces de WhatsApp con el mensaje escrito.
- Diseño: un solo motivo, la flor de hibisco de cinco pétalos (`<symbol id="flor">`). Cada pétalo es un cuadrado con tres esquinas redondeadas; la misma forma es `--petal` en CSS (máscara de fotos, viñetas de la carta). Botones redondos, nada de sombras, degradés ni líneas finas.
- Tipografías: Fraunces (títulos) y Work Sans (texto) desde Google Fonts. Cinco tamaños en `:root`.
- Sin JS el contenido se ve completo: las pestañas muestran todos los paneles y las animaciones de entrada solo se aplican con la clase `.js`.
- El inspector de taste-skill (`inspect.mjs`) se cuelga en `Page.captureScreenshot` con esta página en este equipo; la revisión se hizo con capturas del navegador a 1440, 768 y 375.
