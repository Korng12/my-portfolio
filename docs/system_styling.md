# Styling System

Monochrome editorial minimalism: white page, near-black type, hairline grey borders, serif headlines, generous whitespace. Hierarchy comes from typography and spacing, not colour. The only non-neutral colour is the green availability status.

## How it is wired

| Layer | File | Role |
|---|---|---|
| Tokens | `frontend/src/assets/style/style.css` | CSS custom properties on `:root`, plus base `html`/`body`/`::selection` rules |
| Tailwind mapping | `frontend/tailwind.config.js` | Exposes the tokens as semantic utilities |
| Entry | `frontend/src/style.css` | Imports the tokens, then `@tailwind base/components/utilities` |

To change the theme, edit the values in `style.css`. Components and Tailwind classes pick them up automatically.

## Colour tokens

| Token | Value | Tailwind utility | Use |
|---|---|---|---|
| `--background` | `#FFFFFF` | `bg-background` | Page background |
| `--color-surface` | `#FFFFFF` | `bg-surface` | Section and chip surfaces |
| `--color-soft-accent` | `#F7F7F5` | `bg-soft-accent` | Tinted bands (Tech Stack, Footer), highlighted diagram node |
| `--text-primary` | `#171717` | `text-text-primary` | Headings, body emphasis |
| `--text-secondary` | `#666666` | `text-text-secondary` | Body copy, metadata |
| `--text-tertiary` | `#888888` | `text-text-tertiary` | Captions, diagram labels |
| `--text-inverse` | `#FFFFFF` | `text-text-inverse` | Text on `bg-accent` |
| `--color-border` | `#E5E5E5` | `border-color-border` | All hairline dividers |
| `--color-primary` | `#171717` | `bg-accent`, `text-accent` | Primary buttons, eyebrow labels, bullets, timeline |
| `--color-primary-hover` | `#333333` | `hover:bg-accent-hover` | Primary button hover |
| `--color-status` | `#15803D` | `text-status`, `bg-status` | Availability dot and label only |
| `--color-status-soft` | `#F0FDF4` | `bg-status-soft` | Availability badge background only |

Rules:
- Don't use arbitrary hex classes (`bg-[#…]`). Add a token instead.
- In scoped CSS and SVG, use `var(--token)`. SVG presentation attributes don't resolve `var()`, so put it in `style="…"` or a class (see `ArchitectureDiagram.vue`).
- Technology chips may show the brand's own colour through `BrandIcon` (`:style="{ color: '#' + icon.hex }"`). Brand colour is only allowed there.

## Typography

| Family | Token / utility | Use |
|---|---|---|
| Lora | `--font-serif` / `font-serif` | Headlines, wordmark, emphasised lines |
| Inter | `--font-sans` / `font-sans` (default) | UI and body text |
| IBM Plex Mono | `--font-mono` / `font-mono` | Eyebrows, dates, captions, chips |

Fonts load from Google Fonts in `frontend/index.html`.

Recurring text styles. Copy these class strings so every section stays consistent:

| Role | Classes |
|---|---|
| Hero h1 | `font-serif text-[3.25rem] sm:text-[4.25rem] xl:text-[5rem] font-semibold leading-[1.04] tracking-[-0.045em]` |
| Section h2 | `font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em]` (optionally `md:text-[46px]`) |
| Item h3 | `font-serif text-[30px]`–`[32px] font-semibold leading-[1.12] tracking-[-0.025em]` |
| Eyebrow | `font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent` |
| Body | `text-base leading-7 text-text-secondary` (`text-lg leading-8` for lead paragraphs) |
| Caption | `font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary` |

## Layout patterns

- **Section container:** `mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12`, with `py-16 lg:py-20` or `py-20 lg:py-24`.
- **Section separation:** each bordered section uses `border-t border-color-border`. Don't use `border-y`, because neighbouring sections would draw a doubled line.
- **Grids:** asymmetric two-column at `lg`, e.g. `lg:grid-cols-[0.8fr_1.2fr]`. Lists of items are split by hairline borders, not cards.
- **Chips:** `inline-flex items-center gap-2 rounded-sm border border-color-border px-3 py-1.5 font-mono text-xs text-text-secondary`, with a `BrandIcon` or a Lucide fallback.
- **Buttons:**
  - Primary: `rounded-[4px] bg-accent text-text-inverse hover:bg-accent-hover`.
  - Secondary: `rounded-[4px] border border-color-border hover:border-text-primary`.
- **Breakpoints:** mobile-first, using `sm`, `md` and `lg` (`xl` only for the hero headline).
- **Motion:** subtle and purposeful only (nav underline, diagram packets, status ping). Every animation must turn off under `prefers-reduced-motion`.

## Page sections

`frontend/src/views/HomeView.vue` renders, in order:

| Component | Anchor | Background |
|---|---|---|
| `Header.vue` | — (sticky) | `bg-background` |
| `Profile.vue` | `#home` | page; includes `AvailabilityBadge` + `ArchitectureDiagram` |
| `WhatIDo.vue` | — | page |
| `AboutMe.vue` | `#about` | `bg-surface` |
| `Experience.vue` | `#experience` | `bg-surface` |
| `FeatureProjuect.vue` | `#projects` | `bg-surface` |
| `Education.vue` | `#education` | `bg-surface` |
| `TechStack.vue` | `#tech-stack` | `bg-soft-accent` |
| `Footer.vue` | `#contact` | `bg-soft-accent`; includes `AvailabilityBadge` |

The header nav links to `#home`, `#about`, `#experience`, `#projects` and `#contact`. Keep those IDs if you rename or restructure sections.

## Shared components

- `BrandWordmark.vue`: serif "Mengkong." wordmark that links to `#home`.
- `BrandIcon.vue`: renders a `simple-icons` mark at 16px in `currentColor`.
- `AvailabilityBadge.vue`: green "Open to work" pill with a pulsing dot. Pass `label` to change the text. Remove it from `Profile.vue` and `Footer.vue` when you are no longer looking.
- `ArchitectureDiagram.vue`: animated SVG system diagram for the hero, with a stacked HTML fallback below `sm`.

## Icons

- `simple-icons` for technology and social brand marks.
- `@lucide/vue` for interface icons, typically `:stroke-width="1.5"`–`1.75`.
