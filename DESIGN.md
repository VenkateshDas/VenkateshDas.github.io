# Design

Quiet Swiss-editorial canvas: warm paper-white (`#fbfbf9`), crisp near-black ink (`#111318`), hairline borders, and deep charcoal-slate contrast bands (`#11141c`) for Research and Contact. Deep cobalt (`#1a44d1`) is reserved strictly as a 5–10% accent for active states, data highlights, links, and focus rings. Dark mode follows the system (`prefers-color-scheme: dark`).

- **Type:** `IBM Plex Sans` (400 to 600) for headings and body; `IBM Plex Mono` (400 to 500, `tabular-nums`) for KPIs, chart values, dates, and technical stack chips. Tracking stays within `-0.035em`; `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.
- **Color:** Tokens live in `src/styles/tokens.css`. Warm coral/rust (`--bad` / `--band-warn`) appears only for misleading-shortcut scores, ambiguous human-review branches, and failed verification/retry loops.
- **Page Architecture (FDE Output-First):**
  1. **Hero (`#top`):** Clean two-column Thesis + Editorial Portrait layout (`Enterprise AI, shipped from problem to production.`), 2 crisp CTAs (`What I deliver`, `Work with me`), quiet utility links, and rounded-square portrait (`12px` desktop, `68×68` identity strip on mobile).
  2. **What You Get (`#offerings`):** 2×2 hairline-divided Swiss grid mapping problems handed to me → concrete deliverables shipped, plus the sequential 4-step FDE operating loop (`01`–`04`).
  3. **Production Track Record (`#outcomes`):** Unified 4-system interactive Hypatos Workbench (KPI tab strip + live `500×240` architectural SVG schematics for Document OCR, Hypatos Validate, Composer Connectors, and Agent Optimization) plus `Before Hypatos` outcome cards (Twain, Insaas.ai).
  4. **Technical Capabilities (`#capabilities`):** 3 ruled editorial rows aligned 1:1 with `profile.skills` pairing engineering judgment with brand-icon chips (including geometric Azure mark) and `Applied in:` anchor links.
  5. **Research (`#research`):** Dark-band COLIEE 2022 dual-line adversarial accuracy graph (shortcuts vs. misleading wording).
  6. **Open Source (`#projects`):** Tiered layout — `DocuAssist` and `Deep Research Agent` (`500×240` SVG diagrams) above compact `Native product craft` cards (`Pulse`, `Sparkbox` with real screenshots).
  7. **Recommendations (`#people`):** 3 verified LinkedIn recommendations.
  8. **Career & Education (`#career`):** Compact true-scale 2013–Now bar strip paired with Education, languages, and direct link to `#resume`.
  9. **Contact (`#contact`):** Dark-band scoping CTA with clipboard email copy.
- **Craft rules:** Zero eyebrows above headings, zero side-tab borders (`>1px`), zero nested bordered cards, zero unicode icon glyphs inside SVGs, and `>=12.5px` scrollable mobile nav with pinned `Resume` button.
- **Resume:** Always white, one A4 page (`src/components/ResumeView.tsx`), untouched by portfolio styling.
