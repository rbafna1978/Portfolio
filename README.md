# Rishit Bafna — Portfolio

Personal portfolio built with Next.js 15 (App Router), React 19 and Tailwind CSS 4.
Live at [rishitbafna.vercel.app](https://rishitbafna.vercel.app).

## Sections

A single page laid out as an index. The first screen has the intro and one row per project with its result; each row
opens into a short case study (native `<details>`, so it works without JavaScript). About, Now, Experience, Education
and Contact follow, with a sticky top bar for navigation.

Light and dark themes, keyboard focus styles, a skip link and `prefers-reduced-motion` support are built in.

## Editing content

All content lives in [`data/constants.js`](data/constants.js). Array order is page order.
Wrap measured numbers in `backticks` to set them in mono.
To update the resume, replace [`public/resume.pdf`](public/resume.pdf).

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Structure

```
app/
  layout.tsx      fonts, metadata, ThemeProvider
  page.tsx        renders <Portfolio />
  portfolio.tsx   all sections (server-rendered)
  chrome.tsx      top bar, mobile menu, clock, theme toggle, scroll reveal (client)
  globals.css     light/dark palette tokens and base styles
data/constants.js all site content
public/           resume.pdf, og-image.png
```

## Deployment

Pushing to `main` deploys to Vercel automatically.
