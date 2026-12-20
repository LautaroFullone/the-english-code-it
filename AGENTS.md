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

- `src/pages/index.astro` arma la página en este orden: Hero, Problema, Metodo, Semana, Programas, Testimonios, Nosotras, Agenda (`#asesoria`: calendario de Calendly integrado, sobre papel), Faq (azul, baja hasta el negro del footer, con la Cinta en la costura), Footer. Profes y el viejo Cierre se borraron. Header y WhatsAppFlotante van fuera de `<main>`.
- `src/sections/*.astro`: una sección por archivo. `src/sections/metodo/Final.astro` es el cuerpo de Metodo (titular, texto y recorrido de 4 módulos).
- `src/data/site.ts` (contacto, navegación) y `src/data/metodo.ts` (copy del método). Los datos marcados PENDIENTE son de ejemplo.
- `src/components/CalendlyInline.astro`: el calendario de Calendly dentro de la página. Todo lo de Calendly (enlace, qué tienen que configurar ellas, cómo probar con uno propio con `PUBLIC_CALENDLY_URL`, cómo funciona) está en [CALENDLY.md](CALENDLY.md).
- `src/components/`: Grainient y CurvedLoop (React Bits, CurvedLoop editado con `bandColor`, `bandHeight` y `padY`), Header, WhatsAppFlotante, VideoTestimonio, Wordmark, Icon.
- `brief/`: brief original, fotos de origen e inspiración. `src/assets/fotos/` son las copias optimizadas que usa el sitio.
- `.impeccable/`: contexto del skill Impeccable (sidecar de diseño, live, review).

## Reglas de diseño que no hay que romper

Están completas en DESIGN.md. Las que más se violan:

- Una sola nota roja por pantalla; el CTA rojo manda cuando está. Excepción decidida con el cliente: en Nosotras la cinta roja de la polaroid y los subrayados a mano de «Tati» y «Vicky».
- Caveat máximo dos veces en toda la página ("skill profesional." y el pie "De chicas, juntas.").
- Mono solo para horas, números, meta y etiquetas cortas. Nunca prosa.
- Sin eyebrows ni kickers sobre los títulos. Sin texto con degradé.
- Papel frío gris-blanco, nunca crema.
- Glitch solo en el wordmark del navbar.
- Un solo CurvedLoop; Grainient solo en el hero.
- El movimiento se limita al hero, al CurvedLoop, a la línea del recorrido de Método (una sola vez), al click del video y a la entrada de Nosotras (sello de la polaroid, párrafos que suben, subrayados que se dibujan: Tati y después Vicky) y a la palabra que rota de Agenda (RotatingText, barra roja). Siempre respetar `prefers-reduced-motion`: sin movimiento todo debe verse ya terminado.

## Convenciones

- Todo el texto visible va en español rioplatense (voseo). Los nombres de módulos van en inglés tal como los definió el brief.
- **React Bits: usar siempre su MCP primero.** El registry `@react-bits` está configurado en `components.json` y el servidor MCP de shadcn en `.mcp.json`. Antes de escribir un efecto, botón, tarjeta o fondo a mano, buscar ahí (botones, tarjetas, fondos, bordes, cursores) y leer las props del componente. Si las herramientas del MCP no están disponibles en la sesión, el equivalente por consola es `npx shadcn@latest search @react-bits -q <palabra>` y `npx shadcn@latest view @react-bits/<Nombre>-TS-TW`. Los componentes se agregan con `npx shadcn@latest add @react-bits/<Nombre>-TS-TW --yes` y caen en `src/components/`. No instalar variantes con texto degradé. Si una variante se descarta, borrar su componente y las dependencias que solo usaba.
- Los botones de "Agendá" son enlaces internos a `site.agenda` (`#asesoria`), en la misma pestaña: nunca abren Calendly afuera. El único enlace directo a Calendly es el de respaldo dentro de `CalendlyInline` (si el script no carga). Botones con `onClick` que abran un enlace externo: un solo `window.open`, y probar que abre una única pestaña.
- **Versiones de diseño (siempre que se pidan variantes):** usar el selector global [src/components/VersionSwitch.astro](src/components/VersionSwitch.astro), que ya está montado en `Base.astro`. **Los selectores deben funcionar también en producción** (el cliente compara versiones en el sitio publicado): no condicionarlos a `import.meta.env.DEV` ni esconderlos en el build. No inventar switches propios ni parámetros de URL. Cada variante es un bloque con `data-vg="<seccion>"` y `data-v="a|b|c"` (la primera además lleva `data-default`); el panel flotante abajo a la izquierda lista un grupo por sección y recuerda la elección en localStorage. Verificar cada variante en el navegador del usuario (Chrome, `mcp__claude-in-chrome`) a 390px y a escritorio. Al elegir una, borrar las demás, los atributos `data-vg`/`data-v`/`data-default` y el CSS que sobre; cuando no quede ningún grupo, el panel no se muestra solo. Para el lanzamiento final sin variantes, quitar `<VersionSwitch />` de `Base.astro`. Las islas `client:visible` ocultas no se hidratan.
- **Botón flotante de WhatsApp y botón del hero (decidido con el cliente):** vidrio, no sólido. El flotante (`WhatsAppFlotante.astro`) es una placa de vidrio azul pálido inclinada detrás de una cara esmerilada; el botón "Escribinos por WhatsApp" del hero es una pieza de vidrio liso (`.wg` en `Hero.astro`). El flotante se ve en toda la página salvo en el hero (un solo `IntersectionObserver` sobre `#top`; no ocultarlo en Agenda). El botón rojo de agendar del hero es el único sólido: relieve con filo de luz arriba y oscuro abajo, sube 2px al apuntarlo y **sigue rojo**. El vidrio solo va donde algo flota sobre un fondo cambiante, siempre azul marino tintado para que el ícono tenga contraste también sobre papel. El texto del botón del hero conserva "por WhatsApp": "Escribinos" solo es ambiguo junto a "Agendá".
- **Sin sombra en la palabra "MÉTODO.":** un `box-shadow` difuso sobre el bloque rojo se ve como un rectángulo oscuro de bordes rectos sobre el degradé. Nada con sombra sobre el degradé del hero, salvo los botones.
- Capturas con Playwright: ocultar scrollbar y `astro-dev-toolbar`, y recorrer la página para hidratar las islas.

## Testimonios: decisiones cerradas

- Escritos: escritorio = `testimonios/Muro.astro` (tres columnas, se "escriben" una vez al entrar en pantalla); celular = `testimonios/EnVivo.astro` con `semilla` (arranca con Valentina y Tici ya cargadas, el chat sigue con el resto en bucle). Datos reales en `src/data/testimonios.ts`; «Valentina» es un nombre de ejemplo y «Ezequiel» está pendiente de confirmar (puede ser el mismo Eze).
- Regla: ninguna parte de la sección puede cambiar el alto de la página mientras corre (alto reservado desde el primer render). Hora y vistos solo en el último mensaje de cada persona.
- Videos: pila sticky a todo el ancho en celular, dos columnas centradas en escritorio; nada de scroll horizontal. Solo hay dos: Christian y Agustina (Mauricio se quitó). Los MP4 (`public/videos/christian.mp4`, `agustina.mp4`) ya son H.264 + AAC, 540×960, con el `moov` al principio: no se recomprimen (se perdería calidad y el audio importa). La portada es un cuadro del video en `src/assets/videos/` (Astro lo pasa a webp); la carátula es el cuadro del video bajo una sombra azul profunda (nombre, rol, duración y play abajo a la derecha), igual al inicio y al pausar, sin tapar el video; en la pila de celular, cuando la tarjeta siguiente tapa más de un tercio de una que suena, esa se pausa (la última sigue); sus textos suben de abajo hacia arriba y el play entra al final. El `<video>` se crea recién al tocar (con audio), suena uno solo a la vez y se pausa al salir de pantalla. Sin pantalla completa ni picture-in-picture (`nofullscreen`). Entre videos y mensajes hay un separador con ícono de mensaje genérico (no el de WhatsApp): "Y estos son algunos mensajes que recibimos".
- La ventana del chat en vivo lleva `overflow-anchor: none`: sin eso el navegador compensa el movimiento de los mensajes y corre la página sola mientras se mira otra sección.

## Nosotras: decisiones cerradas

- La polaroid (`.polaroid`) lleva cinta roja (`::before`) y entra con un sello sin pulso. En mobile es chica (`polaroid-xs`, 27% del ancho) y solo asoma por la esquina inferior derecha de la foto: no tiene que tapar las caras. En `md+` es la grande, también en la esquina.
- La cita «Sé inglés, pero no puedo hablarlo» va con comillas curvas “…” y marcador azul. No se usan « ».
- El cierre «Nosotras pensamos distinto.» se sacó. Quedan instalados, sin usar, los componentes de React Bits RotatingText, TextType, DecryptedText, TrueFocus (editado para heredar fuente y alinear a la izquierda) y BlurText, con `motion` y `gsap`, para reusar la idea en otra sección. Si no se usan, borrarlos con sus dependencias.
- Los subrayados de Tati y Vicky los genera la función `trazo()` en `Nosotras.astro` (marcador que se afina, casi recto, apenas en diagonal). Para cambiar la inclinación, tocar el `rise` (unidades del viewBox; 2.2 ≈ 1°).
- La entrada se dispara con `data-anim`/`data-play` en `#nosotras` (script con IntersectionObserver). Con `prefers-reduced-motion` no se pone `data-anim` y no hay animación.

## Trampas aprendidas

- Proceso para variantes (aprendido en esta sesión): armar todas con `VersionSwitch`, mirar las tres en reposo y en hover sobre navy **y** sobre papel, y esperar la decisión; al elegir, borrar las demás junto con su CSS y los atributos. Un grupo por elemento (por ejemplo `wa`, `hero-cta`) para no mezclar decisiones. Si una variante se elimina, sacar también las clases globales que quedan sin uso (por ejemplo `.btn-ghost`).
- Para ver una variante por URL se puede usar `?v-<grupo>=<letra>`, pero el selector recuerda la última en localStorage: al validar, confirmar cuál está activa.
- El `hover` real hay que probarlo con Playwright (`browser_hover`); en Chrome la herramienta de mouse no siempre dispara `:hover`. Playwright solo escribe capturas dentro del repo donde corre: borrarlas al terminar. Si Playwright dice que el navegador está en uso, seguir con Chrome (`mcp__claude-in-chrome`) y crear la pestaña con `tabs_context_mcp`.
- Sombras o brillos que "se ven cuadrados" sobre el degradé: identificar el elemento con `getComputedStyle(el).boxShadow` en vez de adivinar.
- En Astro, el espacio entre texto y una expresión o componente en línea se pierde: escribirlo explícito con `{' '}`.
- Un estilo con scope (`<style>`) pisa a uno global de igual especificidad: para sobrescribirlo, usar un selector compuesto (`figure.polaroid.polaroid-xs`).
- Verificar en Chrome (`mcp__claude-in-chrome`): la ventana no se achica a ancho mobile, así que hay que armar una página con `<iframe>` de 390px (mismo origen) y mover el scroll del iframe por JS. El HMR recarga la pestaña y borra ese arnés: volver a armarlo tras cada edición.
- Las capturas llegan después de que termina una animación: para validar tiempos, leer `getComputedStyle` en distintos instantes y usar el botón de replay del selector.

## Pendientes que dependen del cliente

- Calendly: pasar su página de reservas a español y revisar la disponibilidad (detalle en [CALENDLY.md](CALENDLY.md)). El enlace ya es el real.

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
