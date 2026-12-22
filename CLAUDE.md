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

- `app/layout.tsx` — fonts (Bebas Neue, IBM Plex Sans/Mono via `next/font`), metadata, `ThemeProvider` (`next-themes`, class-based, default dark)
- `app/page.tsx` — renders `<Portfolio />`
- `app/portfolio.tsx` — server component with every section (Hero, Work, About, Now, Experience, Education, Contact) on a shared 12-column index grid; each project is a native `<details>` row
- `app/chrome.tsx` — the only client code: sticky top bar / mobile menu, Tempe clock, theme toggle, scroll reveal
- `app/globals.css` — palette tokens: light on `:root`, dark on `.dark`; exposed to Tailwind as `bg-ink`, `text-fg`, `bg-card`, `text-red`, `bg-lime`
- `data/constants.js` — all content (`Bio`, `caseStudies`, `smallerThings`, `about`, `now`, `experiences`, `skills`, `education`); lines marked `DRAFT` await Rishit's approval

`@/` maps to the project root.

## Conventions

- **Colors**: never hardcode hex/white in components. Use the tokens (`text-fg`, `bg-ink`, `bg-card`) or CSS variables (`var(--red)`, `var(--lime)`, `var(--amber)`, `var(--blue)`, `var(--cyan)`, `var(--mint)`). For alpha on a variable use `color-mix`, not hex suffixes. Both themes must stay readable.
- **Motion**: animate only on entry, hover or click, and play it once. No loops. Add `data-reveal` for a scroll entrance; CSS animations go inside `prefers-reduced-motion: no-preference`. Never hide content before it animates.
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Type**: Bebas Neue is only for the name in the hero. Headings and project titles are IBM Plex Sans. Measured numbers go in `backticks` in `data/constants.js`, which sets them in IBM Plex Mono inline.
- **Project rows**: an open row gets a lime left border and lime title, never a fill. Don't put headings inside `<summary>`; some screen readers drop them.
- **Copy**: first person, short sentences, no em dashes, no buzzwords, only facts Rishit has stated. Row results must be measured.
- **Accessibility**: keep one `h1` (screen-reader only, the visible name is decorative), tap targets >= 44px, text >= 12px and >= 60% opacity, hide decorative/duplicated content with `aria-hidden`.
- **Performance**: Budget: ~160 kB first-load JS (currently 106 kB on the production build); avoid adding heavy dependencies. Keep sections server-rendered.

## Content updates

- Projects: edit `caseStudies` (array order is page order) or `smallerThings` in `data/constants.js`.
- Resume: replace `public/resume.pdf`; keep `Bio`, `experiences`, `education` and skills consistent with it.
- `public/og-image.png` is a 1200x630 capture of the first screen; retake it when the hero or the first rows change.

## History

The previous tactical/"Doom 64" design (split-flap hero, mission cards, skills carousel) was retired when this
design became the main site. It is recoverable from git history before the "Make redesign the main site" commit.
