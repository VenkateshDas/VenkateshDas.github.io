# Venkatesh Murugadas — Portfolio & ATS-Ready Resume

One-page portfolio and a one-page A4 resume. React, plain CSS, no animation library.

## Local Preview

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (e.g. `http://localhost:5173`).

- **Portfolio view:** `/`
- **Direct Resume / PDF view:** `/#resume`

## Updating content

- **Portfolio page:** text, charts and links are in `src/components/Portfolio.tsx`. Email, profile links and languages come from `src/data/profile.ts`.
- **Resume:** everything is in `src/data/profile.ts`.

After changing the resume, refresh the PDF that visitors download:

```bash
npm run resume:pdf
```

It needs Brave, or another Chromium browser through `BROWSER=/path/to/chrome`. It stops without saving if the resume no longer fits one page.

To print a copy with your phone and address, tick the box on `/#resume` and use the browser's print dialog.

## Production Build & Deployment

```bash
npm run build
```

This generates a static `dist/` folder ready for GitHub Pages, Vercel, Netlify, or Cloudflare Pages whenever you decide to host it.
