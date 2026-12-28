# NEXORA CREATIVE STUDIO: reglas del proyecto

Web de una sola página para un estudio que hace webs para negocios.

## Cómo trabajar con el dueño del proyecto
- Es principiante: explicar en español simple y sin preguntas técnicas.
- Si hay que elegir algo, elegir la opción más simple y profesional.
- No publicar en internet sin que lo pida.

## Stack
- Astro + Tailwind CSS 4 (configurado en `src/styles/global.css`, sin `tailwind.config`).
- Una sola página: `src/pages/index.astro`. Cada sección es un componente en `src/components/`.
- Responsive, pensado primero para celular.
- `src/layouts/Base.astro` tiene lo que comparten todas las páginas (título, descripción, vista previa al compartir). La 404 es `src/pages/404.astro`.
- La dirección pública está en `site` de `astro.config.mjs`; de ahí salen el sitemap, robots y la vista previa. Página nueva: sumarla en `src/pages/sitemap.xml.ts`.
- No agregar librerías si se puede resolver sin ellas.

## Diseño
- Fondo negro `#0A0A0A` (`bg-fondo`), acento verde lima `#B6FF00` (`lima`).
- Sobre lima, el texto va siempre en negro.
- Tipografía Montserrat. Títulos grandes en mayúsculas.
- Estilo moderno, premium y juvenil.
- El símbolo del logo es `src/components/Isotipo.astro` (vector). Originales en el .zip de la raíz.

## Estructura (en este orden)
1. Navbar fija: NEXORA, links Servicios / Portfolio / Proceso / Preguntas, botón lima "Quiero mi web"
2. Hero: título, subtítulo, "Quiero mi web" y "Ver ejemplos"
3. Servicios: Landing Page, Web para tu negocio, Catálogo digital (no se ofrece tienda online ni ecommerce)
4. Portfolio: barbería, restaurante y tienda de ropa
5. Proceso en 4 pasos
6. Preguntas frecuentes (acordeón, una abierta a la vez)
7. CTA final con botón a WhatsApp
8. Footer simple: NEXORA CREATIVE STUDIO

## Contenido
- Todos los textos y el WhatsApp viven en `src/data/site.ts`. No escribir textos sueltos en los componentes.
- Todos los botones de contacto usan `BotonWhatsapp.astro`.
- El WhatsApp real ya está cargado en `src/data/site.ts`.
- Servicios de NEXORA sin precios. Los precios del portfolio son de ejemplo, de las marcas inventadas.
- Los ejemplos del portfolio llevan siempre la etiqueta "Concepto Demo".
- El portfolio usa fotos reales (nada de dibujos) en `public/portfolio/`, solo de licencia gratuita. Anotar el origen en `src/data/creditos-fotos.md`.
- Toda foto lleva texto alternativo (`fotoAlt`) y versiones chicas `-600.webp` y `-800.webp`.
- La web no recolecta datos: no agregar cookies, formularios ni páginas legales.
- Nunca inventar clientes, testimonios, premios ni estadísticas.
- Español rioplatense (vos), en primera persona del plural ("diseñamos", "escribinos").

## Comandos
- `npm run dev`: ver la web en la compu (http://localhost:4321)
- `npm run build`: verificar que compila. Correrlo después de cada cambio.
