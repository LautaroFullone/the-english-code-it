# Calendly en la página

El calendario de la asesoría gratuita está **dentro de la página**, en la sección sobre papel `#asesoria`, justo antes de las preguntas frecuentes. Todos los botones de "Agendá" (header, hero, tarjetas de programas, footer) bajan hasta ahí. Nadie sale del sitio para reservar.

## Estado actual (verificado el 20/12/2026)

- Enlace en uso: `https://calendly.com/theenglishcode-it/asesorias`, el de la bio de Instagram. **Es real y está activo.**
- Evento: "Asesoría gratuita para mejorar tu inglés IT", 40 min, Google Meet, zona horaria Buenos Aires, con 8 preguntas propias (teléfono, Instagram, rol, nivel, inversión, formulario de nivelación).
- Probado en escritorio y a 390px: carga, se elige un día, aparecen los horarios y el alto del recuadro se ajusta solo a cada paso. No se hizo ninguna reserva de prueba.

Con el enlace actual, las reservas desde la web caen en el mismo Calendly que usan hoy. No hay que tocar código para que funcione.

## Lo que tienen que configurar ellas en Calendly

Son ajustes de su cuenta, no del sitio:

1. **Idioma en español (importante).** Hoy su página de reservas está en inglés ("Select a Day", "Select a Time"), mientras que la web y sus preguntas están en español. Hay que pasar el idioma de la cuenta o del evento a **Español** desde la configuración de Calendly. El cambio se ve en la web sin tocar nada.
2. **Disponibilidad.** El calendario muestra exactamente los horarios que tienen libres en Calendly. Si casi no hay días marcados, el problema es la disponibilidad del evento, no la web.
3. **Colores (opcional, según el plan).** La web le pide a Calendly fondo blanco, texto marino (`#13163d`) y botón y día elegido en azul código (`#444dcc`). No se usa rojo porque en esa sección el rojo es la barra de la palabra que rota. Calendly aplica esos colores solo en sus planes pagos. En el gratuito se ve con su azul por defecto y la etiqueta "Powered by Calendly", que es lo que pasa hoy. Funciona igual: es solo estética.
4. **Página de confirmación.** Hoy la confirmación aparece dentro del mismo recuadro ("internal"), que es lo ideal para la web. Si la cambian por una redirección a otra página, la persona saldría del sitio al confirmar.

## Probar con tu propio Calendly (sin tocar el de ellas)

Sirve para hacer una reserva completa de punta a punta sin llenarles la agenda a Tati y Vicky.

1. Creá una cuenta gratuita en calendly.com.
2. En **Event Types**, creá un evento **One-on-One** (por ejemplo, de 30 min). Cargá tus horarios en **Availability** y, si querés ver el link de Meet en el mail, elegí Google Meet como ubicación. El plan gratuito alcanza.
3. Copiá el link **del evento** (`https://calendly.com/tu-usuario/30min`), no el de tu perfil.
4. En la raíz del proyecto, copiá `.env.example` a `.env` y pegá el link:
   ```
   PUBLIC_CALENDLY_URL=https://calendly.com/tu-usuario/30min
   ```
5. Reiniciá el servidor de desarrollo (`astro dev stop` y `astro dev --background`). Las variables de entorno se leen al arrancar.
6. Reservá desde la web, mirá el mail de confirmación y cancelá la reserva desde Calendly.

`.env` está en `.gitignore`: no se sube al repositorio. Para volver al de ellas, vaciá la variable o borrá el archivo. El build de producción usa el de ellas mientras `PUBLIC_CALENDLY_URL` no esté definida en el entorno del build.

## Si cambia el enlace

Todo sale de un solo lugar: `src/data/site.ts`, propiedad `calendly`.

```ts
calendly: 'https://calendly.com/<usuario>/<evento>',
```

- Usar el enlace de **un evento** (`/usuario/evento`), no el de la página de perfil (`/usuario`). Con el de perfil, la persona tendría que elegir el evento antes de ver el calendario.
- Pegarlo sin parámetros (`?…`): el componente agrega los suyos.
- Después, `npm run build` y publicar.

## Cómo funciona por dentro

Componente: `src/components/CalendlyInline.astro`. Usa el embed oficial de Calendly (`widget.js` + `Calendly.initInlineWidget`).

- **Velocidad:** el script de Calendly no se baja al abrir la página. Se carga cuando el calendario está a ~900px de entrar en pantalla, o apenas alguien toca un botón que lleva a `#asesoria`.
- **Alto automático:** escucha el mensaje `calendly.page_height` del iframe y ajusta el recuadro. La tarjeta tiene siempre el mismo alto (580px; 520px como mínimo en pantallas bajas) en los tres pasos: elegir día, horarios y formulario. El calendario se ve entero y centrado, y la lista de horarios y el formulario se desplazan por dentro, así la sección no se mueve.
- **Si no carga:** a los 12 s sin respuesta, o si el script falla (por ejemplo, por un bloqueador de anuncios), el recuadro muestra el botón "Elegí tu horario en Calendly", que abre el enlace directo. Sin JavaScript se ve ese mismo botón.
- **Parámetros que agrega al enlace:**
  - `hide_event_type_details=1`: oculta el panel con el nombre y la descripción del evento, porque la web ya lo cuenta a la izquierda.
  - `hide_gdpr_banner=1`: oculta el aviso de cookies de Calendly.
  - Colores: ver el punto 3 de arriba.
  - `utm_source=sitio-web&utm_medium=landing`: en Calendly se puede ver qué reservas llegaron desde la web.
- **Reserva confirmada:** al reservar, el componente dispara el evento `tec:asesoria-agendada` en `document`. Hoy nadie lo escucha. Sirve para conectar analítica más adelante (por ejemplo, una conversión de Meta Ads), con algo así:

```js
document.addEventListener('tec:asesoria-agendada', () => {
  // fbq('track', 'Schedule');  /  gtag('event', 'asesoria_agendada');
});
```

## Checklist antes de publicar

- [ ] Idioma de Calendly en español.
- [ ] Disponibilidad cargada para las próximas semanas.
- [ ] Reservar una vez desde la web publicada (celular y compu) y cancelar la reserva de prueba.
- [ ] Confirmar que el mail de confirmación trae el link de Meet.
