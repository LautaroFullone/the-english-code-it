---
name: The English Code IT
description: Inglés para profesionales IT que entienden todo pero se traban al hablar. A navy-and-paper landing in the voice of their Instagram feed.
colors:
  navy: "#1b2163"
  navy-deep: "#13163d"
  ink: "#0b0c1e"
  bar: "#1f223a"
  indigo: "#2f2f75"
  code-blue: "#444dcc"
  paper: "#f2f4f5"
  paper-shade: "#e4e8ec"
  pale-blue: "#d3d8ea"
  lavender: "#b3b8cc"
  red: "#eb3643"
  red-deep: "#c9202d"
  glitch-cyan: "#35d4dd"
typography:
  display-hero:
    fontFamily: "Bebas Neue, Oswald, Arial Narrow, sans-serif"
    fontSize: "clamp(4.25rem, 11.2vw, 11.5rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "0.005em"
  display:
    fontFamily: "Bebas Neue, Oswald, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 6.2vw, 5.75rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Bebas Neue, Oswald, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 4.4vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.005em"
  title:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.33
  body-lead:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.8rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.12em"
  hand:
    fontFamily: "Caveat, cursive"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0em"
rounded:
  photo-tight: "4px"
  control: "8px"
  button: "12px"
  card: "16px"
  full: "999px"
spacing:
  gutter: "1.25rem"
  gutter-md: "2.5rem"
  container: "78rem"
  row: "1.75rem"
  block: "5rem"
  section: "6rem"
  section-md: "9rem"
components:
  button-primary:
    backgroundColor: "{colors.red-deep}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "0 1.6rem"
    height: "3.5rem"
  button-primary-hover:
    backgroundColor: "{colors.red-deep}"
    textColor: "#ffffff"
  button-glass:
    backgroundColor: "rgb(19 22 61 / 0.45)"
    textColor: "{colors.paper}"
    rounded: "{rounded.button}"
    padding: "0 1.6rem"
    height: "3.5rem"
  button-glass-hover:
    backgroundColor: "rgb(255 255 255 / 0.18)"
    textColor: "{colors.paper}"
  button-ghost-dark:
    textColor: "{colors.navy-deep}"
    rounded: "{rounded.button}"
    padding: "0 1.6rem"
    height: "3.5rem"
  button-ghost-dark-hover:
    backgroundColor: "{colors.navy-deep}"
    textColor: "{colors.paper}"
  header-cta:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy-deep}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.75rem"
  header-bar:
    backgroundColor: "rgb(255 255 255 / 0.07)"
    textColor: "{colors.pale-blue}"
    rounded: "{rounded.card}"
    height: "3.5rem"
  header-bar-scrolled:
    backgroundColor: "rgb(19 22 61 / 0.88)"
  header-cta-hover:
    backgroundColor: "{colors.red-deep}"
    textColor: "#ffffff"
  whatsapp-fab:
    backgroundColor: "rgb(19 22 61 / 0.62)"
    textColor: "{colors.pale-blue}"
    rounded: "14px"
    size: "3rem"
  word-bar:
    backgroundColor: "{colors.bar}"
    textColor: "{colors.paper}"
    padding: "0.08em 0.16em 0"
  card-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy-deep}"
    rounded: "{rounded.card}"
    padding: "2.75rem"
  card-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "2.75rem"
  chat-bubble:
    backgroundColor: "#ffffff"
    textColor: "{colors.navy-deep}"
    rounded: "{rounded.card}"
    padding: "1rem 1.25rem"
---

# Design System: The English Code IT

## Overview

**Creative North Star: "The Feed, Unmuted"**

The site is their Instagram line set at web scale: deep navy grounds, cold paper reading sections, condensed caps that do the talking, and one red note that points at the action. Sections alternate between navy-family grounds (navy, deep navy, indigo, ink) and textured paper, each a full-bleed band with generous vertical air and left-aligned type. Hierarchy comes from scale contrast, not from decoration: display headlines are enormous, body copy is quiet and short-measured.

Personality is warm, direct and a little playful, carried by devices from their feed: a solid bar behind a single word, a handwritten aside, monospace for times and facts, a glitch wordmark. Each device is rationed so it stays a signature instead of becoming texture. Motion lives in seven places only (the hero's Grainient field and headline landing, the CurvedLoop band, the Método journey line that colours itself once, the testimonial videos on click, the two stamps beside the Semana headline, the live audio capsule in Semana, the rotating word in Agenda); everything else is still and fast. Semana's cards also open and close on mobile.

Confirmed rejections: cream or warm paper grounds; stock-photo academy heroes; dark terminal costume; eyebrow or kicker labels above headings.

**Key Characteristics:**
- Navy-family grounds alternating with cool grey-white textured paper.
- Bebas Neue display caps at viewport scale over a quiet Figtree body.
- Red as a single rationed note per screen, owned by the primary CTA when one is present.
- Single-word bars, one handwritten accent pair, mono reserved for meta.
- Hairline-ruled lists instead of boxed cards for most sequences.

## Colors

A cold, saturated navy world with one hot red and a family of pale blue-greys for reading.

### Primary
- **Signal Red** (red, #eb3643): The brand red. Hero pivot-word block ("MÉTODO."), CurvedLoop separators, the red corner of the hero gradient, module-title hover, text selection.
- **Action Red** (red-deep, #c9202d): The darker, higher-contrast red for interaction and for red text on paper: primary button fill, header CTA hover, the single red word or line on paper sections ("mute", "Spoiler: ..."), mic-off icons in the problem scenes. The testimonial play disc is paper with a navy glyph, so the red heading word stays the only red on that screen.

### Secondary
- **Code Blue** (code-blue, #444dcc): Accent on paper. Mono times and meta, check and x icons, the "meses" word on the paper program card, the blue bloom in the gradients. In the Calendly widget it is the button and chosen day colour (when their plan applies custom colours). On navy it is the CurvedLoop band fill, the tint behind the WhatsApp FAB's glass plate and the lit nodes and filled track of the Método journey line.
- **Pale Blue** (pale-blue, #d3d8ea): Secondary text on navy grounds (subtitles, list copy, FAQ answers), the "INGLÉS." word in the hero, alternate chat bubble, focus ring on dark.

### Neutral
- **Brand Navy** (navy, #1b2163): Method, Nosotras and FAQ grounds (the FAQ fades to Ink), featured program card, icon discs on paper, body text color on paper.
- **Deep Navy** (navy-deep, #13163d): Page base, the scrolled header bar, Programas, headline text on paper.
- **Indigo** (indigo, #2f2f75): The light violet ground of the removed Parte II section, kept as a reserved token for a future section (a second stage, a callout band). Today it only colours the scrollbar thumb. Parte II is deliberately not mentioned anywhere on the site: it is an optional extra, and the page sells the two programs (3 and 5 months).
- **Ink** (ink, #0b0c1e): Footer ground and the end of the FAQ fade, shadow tint.
- **Word Bar** (bar, #1f223a): The dark bar behind a single word on paper ("TE BLOQUEÁS.").
- **Cold Paper** (paper, #f2f4f5): Reading-section ground (with a 6% navy-tinted noise), light text on navy and light buttons.
- **Paper Shade** (paper-shade, #e4e8ec): Reserved second paper tone in the theme.
- **Lavender** (lavender, #b3b8cc): Quietest text on navy: mono module numbers, footer copy.
- **Glitch Cyan** (glitch-cyan, #35d4dd): Exists only as the cyan half of the wordmark's offset.

### Named Rules
**The One Red Note Rule.** Red appears as one note per screen: the action, or the pivot word. When a red primary CTA is on screen it wins, and no other red competes in that section. The hero is the one authored pair: the pinned red "MÉTODO." block and the red CTA it leads to. Secondary actions stay quiet: the header CTA is paper and turns red only on hover, and the WhatsApp actions (hero button, FAB) are glass and never red.

**The Cold Paper Rule.** Paper sections are cool grey-white (paper) with navy-tinted grain. Never cream, never warm off-white.

## Typography

**Display Font:** Bebas Neue (with Oswald, Arial Narrow)
**Body Font:** Figtree Variable (with ui-sans-serif, system-ui)
**Label/Mono Font:** JetBrains Mono Variable (with ui-monospace)
**Accent Font:** Caveat 500

**Character:** Shouty condensed caps carry every headline, set tight and huge; a friendly geometric sans keeps the reading calm. Mono and handwriting are spices, measured out.

### Hierarchy
- **Display Hero** (400, clamp(4.25rem, 11.2vw, 11.5rem), 0.86): The hero headline only, one colour per word.
- **Display** (400, clamp(3rem, 6.2vw, 5.75rem), 0.9): Section h2s, uppercase. program numbers ("3 meses") run to 7rem at 0.82.
- **Headline** (400, clamp(2.4rem, 4.4vw, 3.75rem), 0.9): Sub-headings inside sections, pull statements ("Nosotras pensamos distinto."), pillar and card titles at 2.4 to 2.6rem, module names.
- **Title** (Figtree 700, 1.25 to 1.5rem): List-row heads (scenes, week items, teacher names) and FAQ questions (600, 1.25rem).
- **Body Lead** (400, 1.125rem, 1.625): Section intros and subtitles, 30 to 38rem max width.
- **Body** (400, 1.0625rem, 1.6): Row copy, 30 to 36rem max width. `text-wrap: pretty` on paragraphs, `balance` on headings.
- **Label** (JetBrains Mono 500, 0.72 to 0.85rem, 0.08 to 0.16em tracking, often uppercase): Times, numbering, meta, stat labels, sign-off, status row.
- **Hand** (Caveat 500, 1.5rem or 0.78em of the parent display line): The handwritten aside.

### Named Rules
**The Two Hands Rule.** Caveat appears at most twice per page. Today: "skill profesional." closing the method headline, and the polaroid caption "De chicas, juntas." A third use means one of the others goes.

**The Mono Is Meta Rule.** JetBrains Mono is only for times, numbers, meta and short labels (09:30, 01, "1:1 · 60 min · Meet", the sign-off). Never for sentences or prose.

**The No Kicker Rule.** No eyebrow or kicker label sits above a heading. The heading opens the section; context goes beside or below it.

## Layout

One centred container, `min(100% - 2.5rem, 78rem)`, widening the gutter to 2.5rem per side from 768px. Sections are full-bleed colour bands with 6rem vertical padding on mobile and 8 to 9rem from md. Inside, blocks are separated by 5 to 7rem.

Desktop compositions are asymmetric two-column grids (roughly 1fr to 1.6fr, 5rem gap at lg): a headline column against a ruled list, or a photo against copy. Lists are three to five hairline-ruled rows (1.75 to 2.25rem vertical padding) with a fixed-width lead column (time, number or icon disc) and a copy column. Program and "qué es / qué no es" pairs sit in two equal columns with a 1.5rem gap. Everything stacks to a single column below lg; the testimonial videos become a full-width sticky stack below md (each card covers the previous one as you scroll); hero CTAs stack full-width below sm.

The hero fills the viewport (`min-h-dvh`) with the floating header laid over it, headline left-aligned and vertically centred, with a mono status row pinned to its bottom edge.

Método is a two-part block on navy: a two-column opening (headline against the origin copy) and the four-module journey below it. The page ends with two sections. Agenda (#asesoria) is Cold Paper: headline, three one-line booking steps and the Calendly calendar, two columns on desktop (text | a 28rem calendar card with the WhatsApp text link under it), one column on mobile with the card running edge to edge. Then FAQ on Brand Navy fading to Ink with the CurvedLoop band at the seam and the footer on the same Ink and grain, so the three read as one piece.

## Elevation & Depth

Depth is mostly tonal: alternating navy and paper bands, and navy cards on paper. Shadows are soft, low and navy-tinted, used only where something sits physically on top of something else.

### Shadow Vocabulary
- **Lifted CTA** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.28), inset 0 -1px 0 rgb(11 12 30 / 0.22), 0 10px 24px -10px rgb(11 12 30 / 0.75)`): The hero primary button over the gradient, with a light edge on top and a dark edge below. On hover it rises 2px and the outer shadow deepens (`0 16px 28px -12px`).
- **Glass Lift** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.24), 0 10px 24px -12px rgb(11 12 30 / 0.7)`): The hero WhatsApp glass button and the FAB's face.
- **Floating Disc** (`box-shadow: 0 12px 30px -10px rgb(11 12 30 / 0.65)`): The testimonial play disc (0.8 alpha).
- **Pinned Print** (`box-shadow: 0 18px 40px -14px rgb(11 12 30 / 0.7)`): The rotated polaroid.
- **Bubble** (`box-shadow: 0 6px 18px -10px rgb(19 22 61 / 0.35)`): Chat bubbles on paper.

### Named Rules
**The Soft Navy Shadow Rule.** Every shadow is a negative-spread blur tinted with ink or deep navy. No hard offset shadows, no grey shadows.

## Shapes

Gently rounded, never pill-everything. Buttons are 12px; nav links and the header CTA 8px; cards, photos, video frames and chat bubbles 16px; icon discs and FAQ toggles are full circles; the FAB is a 14px rounded square; the polaroid and focus ring use a tight 4px. Word bars are square-cornered blocks. Lists and stats are drawn with hairline rules (white at 15 to 20% on navy, navy at 20% on paper) rather than boxes. The one tilted object is the polaroid (rotate 4deg).

## Components

### Buttons
Big, bold and few: two per action row at most.
- **Shape:** gently rounded (12px), 3.5rem tall, Figtree 700 at 1.125rem, 1.6rem side padding.
- **Primary:** Action Red fill with a faint top-to-bottom ramp (`#d62a38` to Action Red) and a light and dark inner edge, white text, trailing arrow. Used for the booking: hero and featured program card, both linking to the on-page calendar (#asesoria).
- **Hover / Focus:** the hero primary stays red: it rises 2px, its shadow deepens and the arrow slides 4px right. The plain `.btn-primary` (Calendly fallback links) still flips to paper with deep navy text. Buttons press down at 99% scale on active; 0.25 to 0.3s expo-out. Focus is a 2px pale-blue outline (navy on paper) at 3px offset.
- **Glass:** one frosted piece (deep navy at 45%, 12px blur with saturation 1.4, 1px white hairline at 30%, light top edge), paper text, WhatsApp glyph. On hover the fill lifts to white at 18% and the hairline to 50%. Used for "Escribinos por WhatsApp" next to the primary; it never turns red or paper, so the primary stays the only solid button. The copy keeps the channel name: "Escribinos" alone is ambiguous next to the booking button.
- **Ghost Dark:** the paper-ground version, 1.5px deep navy border at 40%, fills deep navy on hover.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** paper card on navy, navy or deep navy card on paper; the featured option is the navy one with a 15% white ring.
- **Shadow Strategy:** none; contrast does the lifting (see Elevation).
- **Internal Padding:** 2rem, 2.5 to 2.75rem from md.

### Navigation
Floating glass bar, fixed over the page with a 1.25rem inset: white at 7% with a 1px white hairline and backdrop blur, 16px corners. Past the hero it settles to deep navy at 88% with a soft shadow. Glitch wordmark left, four Figtree 500 anchors centre in pale blue (8px rounded hover wash at 8% white, text to paper; hidden below lg), and a paper CTA right that turns Action Red on hover.

### Ruled List Row
The workhorse sequence: hairline top rule, last row closes with a bottom rule. A fixed lead column holds a mono time or number, or a 44px navy icon disc; then a Figtree title and body copy.

### Método Journey Line
The four modules (01 to 04) sit in four equal columns, each with a node on a shared track: horizontal across the columns from md, vertical at the left on mobile. The track is white at 18%. Nodes start opaque and the same tone as the track so the line never shows through them. Once, when the block is well in view (0.9s wait to let the headline be read), a Code Blue fill colours the track from node to node and on to the right edge. Each segment eases in and out (`cubic-bezier(0.76, 0, 0.24, 1)`, about 6.9ms per px, 1.4 to 2.6s), so it slows into and out of every node. Each node turns Code Blue and rings once in `#8a91ff` on arrival. The line then stays complete. Reduced motion shows it finished.

### Word Bar
A solid block behind one word or short phrase inside a display headline, padded 0.08em 0.16em 0, square corners. Dark (Word Bar on paper) by default; "BUG" in the Agenda is a Word Bar on paper; the hero's "MÉTODO." is the red version and counts as that screen's red note.

### Glitch Wordmark
"THE ENGLISH CODE" in Figtree 900 italic, paper with a 2px Signal Red and Glitch Cyan offset; a short stepped jolt on hover or focus (off under reduced motion). The footer repeats the name plain, without the glitch.

### Grainient Hero Field
React Bits Grainient filling the hero: deep navy to navy to indigo to code blue to red at 118deg, slow drift, cursor stir, static CSS gradient fallback. Nowhere else on the page repeats it.

### CurvedLoop Band
React Bits CurvedLoop: one wave-shaped Code Blue band (`#444dcc`) on deep navy carrying "Speak smart · Work global" in Bebas caps, paper text, Signal Red separators. A `padY` prop gives the wave vertical air, since the component's horizontal edge mask would otherwise clip the crests. It sits at the bottom of the FAQ, on the seam with the footer: it is their mail sign-off, so it signs the page. The sign-off text appears nowhere else.

### WhatsApp FAB
Glass plate, 3rem, icon only (`aria-label` "Escribinos por WhatsApp"). Behind it sits a tinted glass plate (pale blue to Code Blue at 32% to 18%, 1px hairline, 8px blur) rotated -16deg; in front, a frosted face (deep navy at 62%, 10px blur, white hairline at 28%) with a pale-blue glyph. On hover or focus the plate swings to -26deg, the face shifts 2px up and right, and a small "Escribinos" label slides in to the left. Shown everywhere except the hero (which has its own WhatsApp button), including over Agenda. Same family as the hero glass button.

### Rotating Word (Agenda)
React Bits RotatingText under the Agenda headline: "Preparate para tu próxima" in display caps, then a Signal-red-deep bar (`#c9202d`, square corners, 0.2em side padding, 0.14em from the fixed text) whose width follows the word. Letters drop in from above with a small bounce, staggered from the centre of the word (`drop`, 0.03s), one word every 1.9s: entrevista, daily, reunión, demo, presentación, llamada, review, negociación (all feminine, to agree with "próxima"). This bar is the Agenda screen's one red note. Reduced motion shows the first word still.

### Calendly Card (Agenda)
The official Calendly inline embed (`CalendlyInline.astro`) in a white 16px card, lifted off the paper by a navy hairline and a soft navy shadow, so Calendly's white page joins it seamlessly on any plan. Until it loads, a still month skeleton (no shimmer); the script loads only near the viewport or on a click to #asesoria; the card keeps one fixed height (580px, down to 520px on short screens) through every step, so the section never moves: the day picker sits centred, and the time list and the form scroll inside the card; on failure, a red button to open Calendly directly. Details: CALENDLY.md.

### Chat Bubbles and Video Cards
Written testimonials are WhatsApp-style chats with no card per person: a round initial avatar and the name, then 16px white bubbles stacked tight (a 0.2rem gap, corners squared where messages run together, only the first carries the tail). Time and double ticks float at the end of the person's last bubble and turn from grey to Code Blue once "read". On md+ it is a three-column wall that types itself in once, person by person (typing dots, then the bubbles); below md it is a fixed-height live chat window that starts already loaded with two testimonials and keeps adding the rest, pushing older ones up under a fade. Both reserve their full height from the first render, so nothing here ever moves the page. Video cards are 9:16 frames (the video frame under a deep-navy shade, same at rest and paused) with the name and role in display caps at bottom left and a 64px play disc at bottom right (on pause a deep-navy shade lets the video show through and the text rises in from below); fullscreen is disabled; a generic message-icon divider ("Y estos son algunos mensajes que recibimos") sits above the chats; the video loads only on click, and on mobile they stack full-width.

## Do's and Don'ts

### Do:
- **Do** use glass only where something floats over a changing ground (the navbar, the hero WhatsApp button, the FAB); keep it deep navy tinted so glyphs hold contrast on paper and on navy.
- **Do** keep paper sections on Cold Paper (#f2f4f5) with the navy-tinted grain.
- **Do** give each screen one red note, and let the red primary CTA own it when present.
- **Do** put a dark bar behind single words for emphasis ("TE BLOQUEÁS.", "BUG"); in the hero, "MÉTODO." carries the red version.
- **Do** use mono for times, numbering, meta and short labels only.
- **Do** separate list items with hairline rules and a fixed lead column instead of boxing each one.
- **Do** keep motion to the hero field and headline landing, the one CurvedLoop band, the single Método journey line, click-to-play video, and Semana's two stamps and audio capsule; honour reduced motion.
- **Do** make unlit nodes opaque and tone-matched to their track so lines never show through them.

### Don't:
- **Don't** use cream or warm off-white grounds.
- **Don't** put an eyebrow or kicker label above a heading.
- **Don't** use Caveat more than twice on a page.
- **Don't** set prose, sentences or body copy in mono.
- **Don't** apply the glitch effect to anything but the navbar wordmark.
- **Don't** add a second CurvedLoop marquee or use the Grainient outside the hero.
- **Don't** place a second red element in a section whose red CTA is visible.
- **Don't** use hard offset shadows or grey shadows.
- **Don't** put a blurred shadow on the "MÉTODO." block: over the red of the gradient it reads as a dark rectangle with straight edges.
- **Don't** make the red primary translucent or turn it paper on hover; solid red is what marks the main action.
- **Don't** loop the journey line; it plays once and stays complete.
- **Don't** use gradient text.

### Semana (stamps and cards)

Beside the "Así es una semana en TEC" headline sit two stamps in white caps: "No son clases tradicionales:" on Code Blue, answered half a second later by "hablás desde la primera clase." on Signal Red, the screen's one red note. Each drops in slightly larger, lands with a small overshoot and stays a degree or so off level (-1.5° and +1.2°). Nothing shows before the headline is in view; it replays if it re-enters. On desktop the section is a full-width Clase individual card over four smaller blocks; on mobile it is a list where the chosen row becomes the card (colour ramp from navy to pale blue, none black), and the × closes it so all can be shut.
