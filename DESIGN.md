---
name: Rafi — Portfolio
description: A full-stack engineer's portfolio where scrolling is a dive from lit water to the abyss.
colors:
  foam: "#eef9fb"
  tide: "#c3dde3"
  drift: "#a2c3cb"
  biolume: "#7ef0e8"
  surface: "#0f6a82"
  trench: "#0a2230"
  abyss: "#03101a"
  pill-ink: "#03222c"
  destructive: "#ff8a7a"
typography:
  display:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 11vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "SF Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  field: "12px"
  panel: "16px"
  pill: "999px"
spacing:
  section: "144px"
  section-mobile: "112px"
  panel-pad: "24px"
  stack: "12px"
components:
  button-primary:
    backgroundColor: "{colors.foam}"
    textColor: "{colors.pill-ink}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
    height: "44px"
  button-glass:
    textColor: "{colors.foam}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
    height: "44px"
  panel-glass:
    textColor: "{colors.tide}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  input-field:
    textColor: "{colors.foam}"
    rounded: "{rounded.field}"
    padding: "0 16px"
    height: "48px"
  chip-tech:
    textColor: "{colors.tide}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
---

# Design System: Rafi — Portfolio

## Overview

**Creative North Star: "The Descent"**

The page is a column of water. At the top the water is lit teal with slow light rays and caustic shimmer. Each section is a depth zone: Sunlight (the bio), Twilight (the work history), Midnight (the projects), Abyss (contact). The water darkens as the visitor scrolls, marine snow drifts on one clock, and faint bioluminescent sparks appear only in the deep. A depth gauge reads the metres and the zone name in step with the water.

Content never sits on the water directly. It sits on frosted pressure-glass: panels that blur the live water behind them and catch a hairline of light on their top edge. Type is calm and Apple-like: a geometric display face set tight, a neutral grotesk for reading, and a mono face only for numbers that are data. Motion is slow ease-out and never blocks reading. With reduced motion the water freezes to a still frame that changes only with depth.

**Key Characteristics:**
- One fixed WebGL water column behind every public page, driven by a single depth clock.
- Frosted glass panels and a floating glass pill nav over the live water.
- Sora display, Geist body, SF Mono for depth readings, dates and metadata.
- White pill for the primary action, glass pill for the secondary.
- One accent, biolume cyan, used sparingly.
- Dark only. There is no light theme and no theme toggle.

## Colors

A deep-water palette: near-white foam for text, two cooler greys for reading and quiet text, and one bioluminescent cyan accent over a water ground that runs from surface teal to near-black.

### Primary
- **Biolume Cyan** (biolume): the single accent. It marks the gauge marker, focus rings, the company name in the experience title, the status dot, hover on project titles, and the glow under the primary pill. Never used for large fills or body text.

### Neutral
- **Foam** (foam): headings, primary text, and the primary pill's fill.
- **Tide** (tide): body text and descriptions.
- **Drift** (drift): quiet text such as dates, metadata, labels and placeholders.
- **Surface Water** (surface): the shader's colour at 0 m, and the top stop of the CSS fallback gradient.
- **Trench** (trench): solid panels where glass is not possible (cards, popovers).
- **Abyss** (abyss): the deepest ground and the page background.
- **Pill Ink** (pill-ink): text on the white primary pill.

### Named Rules
**The Depth Is the Palette Rule.** Background colour comes from the water at the current depth, never from a section fill. A section never paints its own background; the water and the glass do that job.

**The One Glow Rule.** Biolume cyan is the only accent. Its rarity is what makes the gauge marker and the deep sparks read as light.

## Typography

**Display Font:** Sora (with system-ui)
**Body Font:** Geist (with system-ui)
**Label/Mono Font:** SF Mono (with ui-monospace)

**Character:** Sora set tight (negative tracking, weight 600) gives headings a calm, engineered presence. Geist stays out of the way for reading. SF Mono appears only where the content is a measurement.

### Hierarchy
- **Display** (600, clamp(3.25rem, 11vw, 6rem), 0.95): the name in the first viewport. Project page titles use clamp(2.5rem, 7vw, 4.5rem).
- **Headline** (600, 2.25rem rising to 3rem at md, -0.03em): section headings such as "Where I've worked" and "Selected work".
- **Title** (600, 1.5rem, -0.02em): project names, the experience role line, and panel headings.
- **Body** (400, about 1.0625rem, 1.65): bio, descriptions, feature lists. Line length stays under about 60ch.
- **Label** (400, 0.75rem mono, tabular numbers): depth readings, dates, the year/role/status row.

### Named Rules
**The Mono Means Data Rule.** SF Mono is for numbers and measurements only: metres, dates, years. Never for headings, buttons or prose.

**The No Eyebrow Rule.** Metadata rows (year, role, status) sit below the title and tagline, never above a heading as a kicker.

## Layout

One centred column, max 64rem (max-w-5xl), for every home section, so the depth gauge always has a clear right gutter. Sections are spaced generously: 112px top and bottom on mobile, 144px from md. Project rows alternate a 7/5 image and text split. The Project Camp lead card spans the full column with its screenshot on top.

At 1440px and wider a thin vertical depth gauge sits fixed at the right edge. Below 1440px the reading moves inside the nav pill, beside the brand ("382 m · Twilight"). The nav is a centred floating pill, max 48rem wide, and becomes a sheet menu on mobile.

## Elevation & Depth

Depth comes from the water and from glass, not from stacked shadows. Glass panels blur the water behind them, which is what lifts them. A soft, long drop shadow and a top inner highlight add the physical edge. Shadows are always cool and dark, never grey or neutral.

### Shadow Vocabulary
- **Glass panel** (`inset 0 1px 0 rgb(255 255 255 / 0.14), 0 24px 60px -24px rgb(0 8 14 / 0.7)`): every content panel.
- **Nav pill** (`inset 0 1px 0 rgb(255 255 255 / 0.12), inset 0 0 0 1px rgb(220 250 255 / 0.08), 0 18px 40px -20px rgb(0 8 14 / 0.8)`): the floating nav.
- **Primary glow** (`0 10px 30px -12px rgb(126 240 232 / 0.55)`): under the white primary pill only; it strengthens on hover.

### Named Rules
**The Glass Over Water Rule.** Every content container is glass over the live water: a translucent gradient fill plus backdrop blur (22px, saturate 140%). A solid opaque card is used only where blur is impossible.

## Shapes

Soft and rounded, never sharp. Panels and image frames use a 16px radius, form fields 12px, and every button and chip is a full pill. There are no hard borders: edges come from a 1px inner highlight or a faint inset ring at about 15–22% foam.

## Components

### Buttons
- **Shape:** full pill (999px), minimum height 44px.
- **Primary:** foam fill with pill-ink text and the primary glow. One per view, for the main action ("Get in touch", "Try the demo", "Send message").
- **Glass (secondary):** 10% foam over a 16px blur with a 22% foam inset ring. Used for "Resume" and secondary links.
- **Hover / Active:** lift 2px with an expo ease-out (cubic-bezier(0.16, 1, 0.3, 1), 0.5s); press scales to 0.97.
- **Text link:** "Case study →" style, tide text that brightens on hover.

### Chips
- **Style:** small pills of 6% foam with a faint inset ring and tide text, for tech stacks. Non-interactive.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** the glass gradient (8.5% to 3.5% light cyan) over backdrop blur.
- **Shadow Strategy:** the glass panel shadow (see Elevation & Depth).
- **Internal Padding:** 24px, rising to 32–40px on large cards.

### Inputs / Fields
- **Style:** 48px tall, 12px radius, 6% foam fill, 15% foam inset ring, drift placeholder.
- **Focus:** a 2px biolume ring replaces the inset ring.

### Navigation
- A floating glass pill, centred, max 48rem: brand "rafi." on the left, the depth reading below 1440px, then Work, About, Experience, Contact and a white Resume pill. It is glass at every scroll position and its shadow deepens after 24px of scroll. On mobile it holds the brand and a round menu button that opens a sheet with display-font links.

### Depth Gauge (signature)
- At 1440px and wider: a 1px vertical line with ticks at 0, 200, 1,000, 4,000 and 6,000 m. A biolume marker slides along it, with the metres in SF Mono and the zone name beside it.
- Below 1440px: a compact reading inside the nav pill ("382 m · Twilight", SF Mono in drift). Nothing fixed ever sits over the reading column.
- Both read from the same depth clock as the water, so the gauge and the colour never disagree. It is decorative (aria-hidden).

## Do's and Don'ts

### Do:
- **Do** tag every home section with a `data-zone` (Surface, Sunlight, Twilight, Midnight, Abyss) so the water, the gauge and the nav reading stay in step.
- **Do** put new content on glass panels (16px radius, backdrop blur) over the water.
- **Do** keep body text at tide or foam and check contrast against the brightest water at that depth (WCAG AA, 4.5:1).
- **Do** keep motion slow and ease-out, starting from visible defaults, and honour reduced motion.

### Don't:
- **Don't** add a light theme or a theme toggle. The site is dark only.
- **Don't** add section backgrounds, numbered section labels, or eyebrow kickers above headings.
- **Don't** use a second accent colour beside biolume cyan.
- **Don't** use SF Mono for anything that is not a number or measurement.
