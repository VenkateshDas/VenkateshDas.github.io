# Design

Quiet Swiss-editorial canvas: warm paper-white (`#fbfbf9`), crisp near-black ink (`#111318`), hairline borders, and deep charcoal-slate contrast bands (`#11141c`) for Research and Contact. Deep cobalt (`#1a44d1`) is reserved strictly as a 5–10% accent for active states, data highlights, links, and focus rings. Dark mode follows the system.

- **Type:** `IBM Plex Sans` (400 to 600) for headings and body; `IBM Plex Mono` (400 to 500, `tabular-nums`) for KPIs, chart values, dates, and technical stack chips. Tracking stays within `-0.035em`; `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.
- **Color:** Tokens live in `src/styles/tokens.css`. Warm coral/rust (`--bad` / `--band-warn`) appears only for misleading-shortcut scores and failed verification branches.
- **Visuals with purpose:** Every graphic communicates real architecture or evidence—a true-scale career timeline, Before → After migration strip, dual-line COLIEE adversarial accuracy graph (shortcuts vs. no shortcuts), authored SVG verification pipeline diagram for DocuAssist, and uncropped product frames for Pulse and Sparkbox.
- **Copy:** Plain, outcome-driven, first person, zero fabricated metrics. Thesis scores come from tables 6.11 to 6.15 of the thesis (42 questions: 20 shortcut-aligned, 22 misleading).
- **Resume:** Always white, one A4 page, result first in each bullet.

The earlier design is in `design/previous-site/`. The previous static preview is in `design/preview/`.
