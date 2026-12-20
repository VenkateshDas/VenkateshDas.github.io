# Design System — European Editorial Monograph

## Aesthetic Direction
Warm archival paper canvas paired with crisp slate-teal typography, a real LinkedIn editorial portrait, an inspirational vertical Career Growth Timeline, bespoke geometric SVG project schematics, and one committed full-bleed dark slate-teal monograph band (`#0E343F`) for the featured MSc Legal NLI thesis.

## Palette Tokens (`src/styles/tokens.css`)
- **Canvas (paper):** `#FAF9F6`
- **Surface (crisp sheet):** `#FFFFFF`
- **Subtle panel (stone tint):** `#F2EFE9`
- **Monograph field (deep slate-teal):** `#0E343F`
- **Ink primary:** `#171717`
- **Ink secondary:** `#43434A`
- **Ink tertiary:** `#666670`
- **Ink on dark:** `#FAF9F6` / muted `#B6D2D9` / subtle `#8DB3BD`
- **Accent:** `#0F4C5C` (hover `#0A3540`, soft `#E6F0F2`, border `#BFD5DA`, on-dark `#7ED0E0`)
- **Hairlines:** `#E4E1D9` (default), `#CDC8BC` (strong)

## Typography
- **Display & editorial headings / pull-quotes / timeline reflections:** `Spectral` (400, 500, 600, italic 400 & 500)
- **Body & UI:** `Albert Sans` (400, 500, 600)
- **Dates, repository slugs, CGPAs & tabular figures only:** `JetBrains Mono` (400, 500) with `font-variant-numeric: tabular-nums`

## Key Sections & Components
- **Navbar (`Navbar.tsx`):** Sticky `64px` bar with `28×28` rounded-square portrait avatar, `Journey / Projects / Writing / Background` active-tracked links, `Portfolio | Resume · PDF` switcher, and `2px` scroll-progress hairline.
- **Hero (`Hero.tsx`):** Asymmetric 2-column layout pairing a value-first headline + 2×2 *"What you get working with me"* deliverable grid (left) with a unified LinkedIn portrait card & coordinates (right). Portrait served locally (`public/venkatesh-portrait.webp` + `.jpg`).
- **Career Growth Timeline (`CareerTimelineSection.tsx`):** Vertical editorial spine with toggle between **`Growth Story (2013 → Today)`** (default) and **`Latest First`**, charting progression from Anna University (Chennai) → OVGU Germany → Insaas.ai → Twain First Employee → Legal AI Thesis → Hypatos Today.
- **Research Monograph & Visual Projects (`ResearchProjectsSection.tsx`):** Full-bleed `#0E343F` band with `Problem / Approach / Result` breakdown and 3-stage SVG pipeline diagram, followed by a 3-column visual project grid where each project features a bespoke geometric SVG schematic (`TF-IDF/BM-25/ML Ranker`, `BiLSTM + Attention Heatmap`, `Web UI ↔ SPARQL ↔ RDF Fuseki Graph`).
- **ATS Resume (`ResumeView.tsx`):** Pure single-column semantic HTML (`#resume`), privacy toggle for phone/street address, two-line zero-dangle contact header, and A4 `@media print` styles.
