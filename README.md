# Rishit Bafna — Portfolio

Personal portfolio built with Next.js 15 (App Router), React 19 and Tailwind CSS 4.
Live at [rishitbafna.vercel.app](https://rishitbafna.vercel.app).

## Sections

A single page with a sidebar (top bar on mobile) that tracks your scroll position: Intro, Work, About, Now,
Experience, Education, Contact.

Light and dark themes, keyboard focus styles, a skip link and `prefers-reduced-motion` support are built in.

## Editing content

All content lives in [`data/constants.js`](data/constants.js). Array order is page order.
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
  chrome.tsx      sidebar, mobile menu, clock, theme toggle, scroll reveal (client)
  globals.css     light/dark palette tokens and base styles
data/constants.js all site content
public/           resume.pdf, og-image.png
```

## Deployment

Pushing to `main` deploys to Vercel automatically.
