# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Commands

```bash
npm run dev     # dev server on :3000
npm run build   # production build
npm run lint    # eslint
```

## Architecture

Single-page portfolio on Next.js 15 (App Router), React 19, Tailwind CSS v4. No animation library.

- `app/layout.tsx` — fonts (Bebas Neue, IBM Plex Sans, Covered By Your Grace via `next/font`), metadata, `ThemeProvider` (`next-themes`, class-based, default dark)
- `app/page.tsx` — renders `<Portfolio />`
- `app/portfolio.tsx` — server component with every section (Hero, Work, About, Now, Experience, Education, Contact) as an engineer's notebook. Drawings are inline SVG `Ink` strokes; each project is a `.spread` in one of three layouts (a, b, c)
- `app/chrome.tsx` — the only client code: sticky top bar / mobile menu, Tempe clock, theme toggle, scroll reveal
- `app/ink.tsx` — `Ink`, the hand-drawn SVG stroke shared by both
- `app/globals.css` — palette tokens: light on `:root`, dark on `.dark`, plus notebook surfaces (`--paper`, `--sticky`, `--slip`, `--tape`, `--highlight`, `--rule`); exposed to Tailwind as `bg-ink`, `text-fg`, `bg-card`, `text-red`, `bg-lime`
- `data/constants.js` — all content (`Bio`, `caseStudies`, `smallerThings`, `about`, `now`, `experiences`, `skills`, `education`)

`@/` maps to the project root.

## Conventions

- **Colors**: never hardcode hex/white in components. Use the tokens (`text-fg`, `bg-ink`, `bg-card`) or CSS variables (`var(--red)`, `var(--lime)`, `var(--amber)`, `var(--blue)`, `var(--cyan)`, `var(--mint)`). For alpha on a variable use `color-mix`, not hex suffixes. Both themes must stay readable.
- **Motion**: animate only on entry, hover or click, and play it once. No loops. Add `data-reveal` for a scroll entrance or `data-draw` on an SVG to draw it in; CSS animations go inside `prefers-reduced-motion: no-preference`. Never hide content before it animates.
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Type**: Bebas Neue for the name and page titles, IBM Plex Sans for everything people read. `.hand` (handwriting) is for short notes, labels and dates only, never below 1.5rem: its colors rely on the large-text contrast ratio.
- **Highlighter**: `backticks` in `data/constants.js` become a highlight. Keep it to one to three per block.
- **Corrections**: exactly two, Raft ("zero data loss") and RiskStream ("0.94"). Both were real claims on the old resume and site. Never invent one.
- **Humor**: only as short handwritten margin notes (`note`) and "the pundit's take" on What I learned.
- **Off-grid**: tilt with the `rotate` property (`tilt()`), so `transform` stays free for motion. No two neighboring boxes should share a shape or angle. Drawings show real values only.
- **Mobile menu**: a native `<dialog>` opened by `command`/`commandfor`, so it works without JS; the click handlers are for browsers without those attributes. Focus draws a circle, hover and the current section an underline.
- **Contrast**: axe can't measure text on the grid background. Check with a flat `--ink` body, and again with the color where two `--rule` lines cross.
- **Copy**: first person, short sentences, no em dashes, no buzzwords, only facts Rishit has stated. Results must be measured.
- **Accessibility**: keep one `h1` (screen-reader only, the visible name is decorative), tap targets >= 44px, text >= 12px and >= 60% opacity, hide decorative/duplicated content with `aria-hidden`.
- **Performance**: Budget: ~160 kB first-load JS (currently 106 kB on the production build); avoid adding heavy dependencies. Keep sections server-rendered.

## Content updates

- Projects: edit `caseStudies` (array order is page order; a new project also needs an entry in `drawings` and a hero `Scrap`) or `smallerThings` in `data/constants.js`.
- Photo: put a portrait in `public/` and set `about.photo`; the polaroid is hidden until then.
- Resume: replace `public/resume.pdf`; keep `Bio`, `experiences`, `education` and skills consistent with it.
- `public/og-image.png` is a 1200x630 capture of the light first screen; retake it when the hero changes.

## History

The previous tactical/"Doom 64" design (split-flap hero, mission cards, skills carousel) was retired when this
design became the main site. It is recoverable from git history before the "Make redesign the main site" commit.
