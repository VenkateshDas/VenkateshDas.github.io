# Venkatesh Murugadas — Portfolio & ATS-Ready Resume

Editorial, research-minimal portfolio website and single-column ATS-ready PDF resume powered by a single typed data file (`src/data/profile.ts`).

## Local Preview

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (e.g. `http://localhost:5173`).

- **Portfolio view:** `/`
- **Direct Resume / PDF view:** `/#resume`

## Updating Content (Including Hypatos)

All text, metrics, experience, projects, writing links, education, skills, and endorsements live in **one file**:

```
src/data/profile.ts
```

To add your **Hypatos** accomplishments later, open `src/data/profile.ts`, find the `id: 'hypatos'` block under `experience`, and fill in the `highlights` array. Both the web portfolio and the downloadable PDF resume update automatically.

## Exporting the ATS-Ready PDF Resume

1. Click **Resume · PDF** in the top navigation bar (or visit `/#resume`).
2. Toggle **Include phone & street address** on if you are sending the PDF directly to a recruiter/application (kept off by default for privacy).
3. Click **Download / Print PDF**.
4. In the browser print dialog:
   - Destination: **Save as PDF**
   - Paper size: **A4**
   - Uncheck **Headers and footers**

All navigation bars and controls are automatically stripped by `@media print`.

## Production Build & Deployment

```bash
npm run build
```

This generates a static `dist/` folder ready for GitHub Pages, Vercel, Netlify, or Cloudflare Pages whenever you decide to host it.
