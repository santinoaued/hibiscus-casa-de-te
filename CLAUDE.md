# Hibiscus Casa de Té (propuesta de Raudo Estudio)

Sitio de una página en Astro 7, salida estática. Demo en GitHub Pages: https://santinoaued.github.io/hibiscus-casa-de-te/

- `src/pages/index.astro` es toda la página. Los datos están en `src/data/`: la carta y la delicatessen en `carta.ts`, y teléfono, dirección y WhatsApp en `site.ts`.
- `src/styles/global.css` tiene todo el CSS. `src/scripts/main.js` tiene las pestañas, el fundido del hero, el formulario de reserva y las animaciones de entrada.
- Las imágenes están en `src/assets/` y se sirven con `<Image>` de `astro:assets`, que genera el srcset. Los créditos están en `src/assets/CREDITOS.md` y en el pie de la página.
- Tipografías alojadas en el sitio con Fontsource: `@fontsource-variable/fraunces/opsz.css` (familia "Fraunces Variable") y Work Sans 400/600.
- WhatsApp: la constante `WHATSAPP` está en `src/data/site.ts`. Los enlaces se arman en el build. El formulario recibe el número por `data-whatsapp`.
- `base` y `site` salen de `BASE_PATH` y `PUBLIC_SITE_URL`. El workflow `.github/workflows/deploy.yml` los fija para Pages. Para un build local con base desde Git Bash hay que usar PowerShell, porque Git Bash convierte `/hibiscus-casa-de-te/` en una ruta de Windows.
- Dev: `npm run dev` en el puerto 4332.
- Diseño:
  - Un solo motivo: la flor de cinco pétalos (`<symbol id="flor">`). La misma forma es `--petal` en CSS.
  - Botones redondos. Nada de sombras, degradés ni líneas finas.
- Celulares (hasta 760px):
  - La barra superior no es fija y las acciones van a `.barra-movil`, abajo.
  - Las pestañas de la carta van en una sola fila con desplazamiento lateral.
- Sin JS el contenido se ve completo: todas las pestañas visibles y sin animaciones de entrada (dependen de la clase `.js`).
- El inspector de taste-skill (`inspect.mjs`) se cuelga en `Page.captureScreenshot` en este equipo. La revisión se hace con capturas del navegador.
