# The English Code IT

Landing de una sola página, solo en español, para el programa de inglés de Tati y Vicky dirigido a profesionales de IT que entienden inglés pero se traban al hablar. Es una propuesta para venderles, no un sitio en producción de ellas. Contexto de producto en [PRODUCT.md](PRODUCT.md); sistema visual en [DESIGN.md](DESIGN.md) (la sidecar `.impeccable/design.json` lo refleja).

## Comandos

```sh
npm run dev       # servidor en localhost:4321 (ver "Astro: desarrollo" abajo: en segundo plano)
npm run build     # build estático a ./dist; es la verificación principal
npm run preview
```

No hay tests ni linter. `astro check` nunca se corrió: pide instalar `@astrojs/check`. TypeScript es estricto.

## Stack

Astro 7 estático, Tailwind CSS 4 (plugin de Vite, tokens en `src/styles/global.css`), React 19 solo para islas (`client:visible` / `client:idle`). Fuentes por `@fontsource`: Bebas Neue (display), Figtree (cuerpo), JetBrains Mono (meta), Caveat (manuscrita). Íconos con `lucide-static` y `simple-icons`, vía `src/components/Icon.astro`.

## Estructura

- `src/pages/index.astro` arma la página en este orden: Hero, Problema, Metodo, Semana, Programas, Testimonios, Nosotras, Profes, Faq, Cinta, Cierre, Footer. Header y WhatsAppFlotante van fuera de `<main>`.
- `src/sections/*.astro`: una sección por archivo. `src/sections/metodo/Final.astro` es el cuerpo de Metodo (titular, texto y recorrido de 4 módulos).
- `src/data/site.ts` (contacto, navegación) y `src/data/metodo.ts` (copy del método). Los datos marcados PENDIENTE son de ejemplo.
- `src/components/`: Grainient y CurvedLoop (React Bits, CurvedLoop editado con `bandColor`, `bandHeight` y `padY`), Header, WhatsAppFlotante, VideoTestimonio, Wordmark, Icon.
- `brief/`: brief original, fotos de origen e inspiración. `src/assets/fotos/` son las copias optimizadas que usa el sitio.
- `.impeccable/`: contexto del skill Impeccable (sidecar de diseño, live, review).

## Reglas de diseño que no hay que romper

Están completas en DESIGN.md. Las que más se violan:

- Una sola nota roja por pantalla; el CTA rojo manda cuando está.
- Caveat máximo dos veces en toda la página ("skill profesional." y el pie "De chicas, juntas.").
- Mono solo para horas, números, meta y etiquetas cortas. Nunca prosa.
- Sin eyebrows ni kickers sobre los títulos. Sin texto con degradé.
- Papel frío gris-blanco, nunca crema.
- Glitch solo en el wordmark del navbar.
- Un solo CurvedLoop; Grainient solo en el hero.
- El movimiento se limita al hero, al CurvedLoop, a la línea del recorrido de Método (una sola vez) y al click del video. Siempre respetar `prefers-reduced-motion`.

## Convenciones

- Todo el texto visible va en español rioplatense (voseo). Los nombres de módulos van en inglés tal como los definió el brief.
- **React Bits: usar siempre su MCP primero.** El registry `@react-bits` está configurado en `components.json` y el servidor MCP de shadcn en `.mcp.json`. Antes de escribir un efecto, botón, tarjeta o fondo a mano, buscar ahí (botones, tarjetas, fondos, bordes, cursores) y leer las props del componente. Si las herramientas del MCP no están disponibles en la sesión, el equivalente por consola es `npx shadcn@latest search @react-bits -q <palabra>` y `npx shadcn@latest view @react-bits/<Nombre>-TS-TW`. Los componentes se agregan con `npx shadcn@latest add @react-bits/<Nombre>-TS-TW --yes` y caen en `src/components/`. No instalar variantes con texto degradé. Si una variante se descarta, borrar su componente y las dependencias que solo usaba.
- Botones con `onClick` que abren un enlace (Calendly): un solo `window.open`, y probar que abre una única pestaña. Si el botón puede ser un enlace, preferir `<a target="_blank" rel="noopener">`.
- **Versiones de diseño (siempre que se pidan variantes):** usar el selector global [src/components/VersionSwitch.astro](src/components/VersionSwitch.astro), que ya está montado en `Base.astro`. **Los selectores deben funcionar también en producción** (el cliente compara versiones en el sitio publicado): no condicionarlos a `import.meta.env.DEV` ni esconderlos en el build. No inventar switches propios ni parámetros de URL. Cada variante es un bloque con `data-vg="<seccion>"` y `data-v="a|b|c"` (la primera además lleva `data-default`); el panel flotante abajo a la izquierda lista un grupo por sección y recuerda la elección en localStorage. Verificar cada variante en el navegador del usuario (Chrome, `mcp__claude-in-chrome`) a 390px y a escritorio. Al elegir una, borrar las demás, los atributos `data-vg`/`data-v`/`data-default` y el CSS que sobre; cuando no quede ningún grupo, el panel no se muestra solo. Para el lanzamiento final sin variantes, quitar `<VersionSwitch />` de `Base.astro`. Las islas `client:visible` ocultas no se hidratan.
- Capturas con Playwright: ocultar scrollbar y `astro-dev-toolbar`, y recorrer la página para hidratar las islas.

## Pendientes que dependen del cliente

- Número real de WhatsApp (el enlace en `site.ts` no tiene número).
- MP4 de testimonios en `public/videos`, conectados con `src` en `VideoTestimonio` desde `Testimonios.astro`.
- Fotos individuales de Tati y Vicky en alta (las actuales son recortes de baja resolución) y fotos de Agustina y Sofía.
- Consentimiento para nombres de alumnos y confirmar con Tati y Vicky el copy de módulos y cifras (60 min, +10 años).
- No se buscan ni se bajan fotos de ellas por cuenta propia: las pasa el cliente.

## Astro: desarrollo

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Astro: documentación

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
