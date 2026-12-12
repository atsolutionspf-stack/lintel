# CLAUDE.md

Instrucciones para trabajar en este repositorio. Léelas antes de cambiar nada.

## Qué es

**Dintel** (antes Lintel; cambio de nombre el 17/11/2026) es el estudio de AT Solutions que vende webs para **cualquier negocio** (no solo restaurantes). Esta es su web: una *one page* en español e inglés con cuatro packs (Simple, Avanzada, Profesional y Personalizada), la hora de mantenimiento y un formulario de contacto.

- Dintel es una marca **separada** de **Clientia** (antes EasyHost), el software TPV y CRM. Clientia solo aparece en la tarjeta «¿Eres un restaurante?», en Servicios adicionales (no va dentro de ningún pack).
- La web de Clientia es otro proyecto: repositorio `atsolutionspf-stack/EasyHost`, publicada en https://easyhost.atsolutionspf.workers.dev.

## Dónde vive la web

La web se publica en el Worker `dintel` (https://dintel.atsolutionspf.workers.dev, desde el 17/11/2026). La dirección antigua, `lintel.atsolutionspf.workers.dev`, es ahora un Worker aparte (`redireccion-lintel/`) que redirige con 301 a la misma página en la nueva; no lo borres mientras haya enlaces antiguos circulando. Conserva el nombre antiguo el repositorio `atsolutionspf-stack/lintel`.

Hay **dos versiones publicadas** con el mismo contenido. Antes de cambiar algo, pregunta cuál hay que tocar si no está claro.

| Versión | Dónde se edita | Publicada en |
| --- | --- | --- |
| Código (este repo) | Vite + React + TypeScript | https://dintel.atsolutionspf.workers.dev (Cloudflare Worker `dintel`) |
| Framer | Proyecto «Lintel» en el workspace de Framer de GIO (sigue con el nombre antiguo) | https://early-galaxy-770441.framer.app |

**Rediseño (9/11/2026):** portada oscura con el plano animado, cinta con lo que incluyen los packs, pack Avanzada «Recomendado» con plazos de entrega, comparativa, «Cómo trabajamos», preguntas frecuentes y contacto oscuro como cierre. **Las dos versiones (código y Framer) tienen el mismo diseño.** Si cambias una, avisa de que la otra queda desactualizada.

En Framer, el plano de los packs es un componente de código (`PacksBlueprint.tsx`) con el mismo contenido que `src/components/Blueprint.tsx` y `src/components/Packs.tsx`. Si cambias los packs o los precios en un sitio, avisa de que el otro queda desactualizado.

## Comandos

```bash
npm install
npm run dev       # desarrollo
npm run build     # comprueba tipos (tsc) y genera /dist
npx wrangler deploy   # publica /dist en el Worker `dintel` de Cloudflare
```

`npm run build` debe pasar sin errores antes de cualquier commit o despliegue.

## Estructura

| Qué | Archivo |
| --- | --- |
| Precios (una sola vez, valen para los dos idiomas) | `src/config/packs.ts` → `prices` |
| Textos de los packs y del mantenimiento | `src/config/packs.ts` |
| Resto de textos, email, destino del formulario, bloque y enlace de Clientia (`clientia`, `clientiaUrl`) | `src/config/site.ts` |
| Plano de la web (dibujo SVG que cambia según el pack) | `src/components/Blueprint.tsx` |
| Intro de entrada (el logo real con dos puertas que se abren a la luz; solo la primera visita de cada pestaña) | `src/lib/intro.ts`, geometría en `src/config/logo.ts` |
| Portada y su plano animado | `src/components/Hero.tsx`, `src/components/HeroBlueprint.tsx` |
| Cinta (ticker) | `src/components/Ticker.tsx` (textos en `site.ticker`) |
| Selector de packs y ficha del pack | `src/components/Packs.tsx` |
| Comparativa (matriz de incluido / no incluido) | `src/components/Compare.tsx`, `compareMatrix` en `src/config/packs.ts` |
| Cómo trabajamos | `src/components/Process.tsx` (textos en `site.process`) |
| Últimos proyectos (webs reales hechas por Dintel, con enlace) | `src/components/Projects.tsx` (textos y lista en `site.projects`; capturas de portada en `public/proyectos/`, WebP 960×600) |
| Preguntas frecuentes | `src/components/Faq.tsx` (textos en `site.faq`) |
| Servicios adicionales: hora de mantenimiento y tarjeta de Clientia | `src/components/Maintenance.tsx` |
| Envío del formulario (FormSubmit → correo a dintel.at@gmail.com) | `src/lib/contact.ts`, `formEndpoint` en `src/config/site.ts` |
| Colores, tipografía y espaciados | `src/styles/tokens.css` |
| SEO y dominio | `index.html` (español) y `en/index.html` (inglés) |
| Páginas legales | `public/aviso-legal/`, `public/politica-de-*/`, `public/en/*/` |
| Despliegue | `wrangler.jsonc` (web) y `redireccion-lintel/` (dirección antigua → nueva) |

## Reglas del proyecto

- **Dos idiomas siempre a la par.** Español en `/`, inglés en `/en/`. Cada texto está en los bloques `es` y `en` de `src/config`; si cambias uno, cambia el otro.
- **Precios en un solo sitio:** `prices` en `src/config/packs.ts`. No los escribas a mano en los textos.
- **Todos los packs son de pago único, sin suscripción.**
- **Sin «TPV» ni «CRM» en los packs.** La parte de datos se llama siempre **«Base de datos»** (solo en Profesional), porque los packs son para cualquier negocio. «TPV» y «CRM» solo aparecen al hablar de Clientia.
- **Clientia:** «Planes desde 19 €/mes» debe coincidir con el plan más barato de la web de Clientia (ahora Essential).
- **Datos confirmados por AT Solutions (9/11/2026):** dominio y hosting se contratan aparte (ayudamos a configurarlos); plazos de entrega: Simple hasta 48 h, Avanzada hasta 7 días, Profesional hasta 12 días. Están en las preguntas frecuentes de Framer.
- **Sin datos inventados:** nada de testimonios, cifras de clientes, ejemplos de webs inventados, teléfonos ni emails falsos. En «Últimos proyectos» solo van webs reales que AT Solutions confirme (Secret Spot, https://secretspotpuzol.com, desde el 10/12/2026; GrooveKleaner, https://groovekleaner.ciaterbox.workers.dev, y Escuela Infantil Santa Klaus, https://escuela-santa-klaus.ciaterbox.workers.dev, desde el 12/12/2026). Lo que falte va como placeholder entre corchetes (`[Teléfono de contacto]`) o con dominio `.example`.
- **Textos generales**, para cualquier negocio: «tu negocio», «catálogo», «reservas y citas». No vuelvas a hablar solo de restaurantes.
- **Marca «Escuadra» (manual de marca v2.0, 13/11/2026):** paleta cobalto `#2340C8` (principal, confianza) · hormigón `#E7E8E4` (apoyo, orden) · ámbar `#FFB547` (acción: botones con texto en tinta `#12141C`), proporción 60 · 30 · 10. Tipografías: Unbounded (logo y titulares), Manrope (texto), IBM Plex Mono (datos y cotas). El ámbar no se usa como texto sobre claro: para eso está `#8A5700`. Usa siempre los tokens de `src/styles/tokens.css`.
- **Logotipo:** el símbolo «Escuadra» (viga + jamba en cobalto y un cuadrado de luz en ámbar) y el nombre siempre en minúscula, «dintel», en Unbounded. Está en `src/components/Nav.tsx` y `public/favicon.svg`. Manual de marca: https://claude.ai/artifact/GKUCsupiQc4JHcnH52Eq7i
- **Responsive:** la web debe verse bien de 375 px a 1440 px, sin scroll horizontal. Compruébalo en el navegador después de cambios visuales.
- **Accesibilidad:** etiquetas visibles en el formulario, foco visible, y `prefers-reduced-motion` respetado.

## Commits y despliegue

- Mensajes de commit en español, describiendo el cambio para una persona (no para el código).
- Rama `main` en `atsolutionspf-stack/lintel` (privado).
- Publicar en Cloudflare o en Framer es visible para todo el mundo: hazlo solo cuando te lo pidan.

## Pendiente

- Teléfono real (`src/config/site.ts`). El email de contacto es `dintel.at@gmail.com` (desde el 17/11/2026; antes lintelwebs@gmail.com). Si se cambia, FormSubmit pide activar el nuevo correo con el primer envío.
- Dominio definitivo para Dintel (por elegir y comprobar) en `index.html` y `en/index.html`; ahora usan `www.dintel.example`.
- Textos legales.
- Avanzada: qué «otras ventajas» incluye además de reservas, pedidos y catálogo.
- Clientia vende el add-on «Página web propia conectada» a +29 €/mes y dice que la web se diseña con Lintel (ahora Dintel); en Dintel las webs son de pago único. Falta decidir cómo se combinan y explicarlo igual en las dos webs.
- Decidir cuál de las dos versiones (Cloudflare o Framer) es la principal y retirar la otra.

## Cómo trabajar

- Piensa antes de programar: di tus suposiciones y, si algo no está claro, pregunta.
- El mínimo código que resuelva el problema; nada especulativo ni configurable «por si acaso».
- Cambios quirúrgicos: toca solo lo necesario y respeta el estilo existente.
- Define cómo comprobarás el resultado (build, navegador, móvil) y compruébalo antes de dar algo por hecho.
