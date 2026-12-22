# Design

Direction: **Atelier Dossier** — an architectural engineering monograph built around warm paper stock, crisp white elevated sheets, quiet stone bands, pine-teal structure, and a deep forest-obsidian close. Editable layout and token blueprint lives in [`design/portfolio-redesign.figcraft`](design/portfolio-redesign.figcraft).

## Tokens (`src/styles/tokens.css`)

| Role | Value | Use |
|---|---|---|
| Canvas (paper) | `#F7F6F2` | primary page ground (harmonizes with warm ivory portrait backdrop) |
| Surface | `#FFFFFF` | elevated sheets, cards, proof ledger, chart, resume sheet |
| Subtle (stone) | `#EFECE6` | services band, pipeline inspector frame, figure stages |
| Dark | `#111816` | closing contact band & DocuAssist code window (`#1B2421` bar) |
| Accent (pine-teal) | `#0B5D4A` (hover `#084738`, soft `#E3F0EC`) | primary CTAs, structural rules, active nav/stages, status marks |
| Signal (burnt copper) | `#B44D18` | thesis adversarial accuracy-drop segments & deltas only |
| Ink (on light) | `#121817` / `#424D4A` / `#5A6662` | primary, secondary, tertiary text (WCAG AA on paper/white) |
| Ink (on dark) | `#F4F3EE` / `#A8B5B0` | primary, muted text inside the contact band and code window |
| Borders | `rgba(18, 24, 23, 0.11)` / `0.22` | quiet hairlines and strong control borders |

- **Typography:**
  - **Bricolage Grotesque** `500`/`600` for display headings, section titles, and headline figures (`-0.025em` to `-0.03em` tracking).
  - **IBM Plex Sans** `400`/`500`/`600` for body copy (`18px`, measure `≤ 66ch`) and UI controls.
  - **IBM Plex Mono** `400`/`500` (`tabular-nums`) for metadata, axis ticks, pipeline indices, status labels, and code excerpts.
- **Spacing & Radii:** Strict 4px base grid. Nested radii: `--radius-lg: 12px` (cards/sheets), `--radius-md: 8px` (buttons/inner panels), `--radius-sm: 4px` (tags). Quiet neutral shadows (`--shadow-xs`, `--shadow-sm`), no glows, gradients, or emojis.

## Composition

1. **Sticky Header** (`68px`, blurred paper): `VM` mark + name, 5 section links with accurate scroll-spy tracking, `Resume`, `Email me`, and an accessible mobile menu drawer at `≤ 900px`.
2. **Hero & Verified Proof Ledger** (fits inside `1440×900`): asymmetric split (`1.35fr / 340px`) directly on `#F7F6F2` paper positioning Venkatesh at the intersection of business economics, governance, and agent architecture (`Diagnose / Architect / Verify`), with `Email me`, `Resume (PDF)`, and `Copy email`. Directly below: 4-column Proof Ledger spanning cost (`98%`), adoption (`>95%`), speed (`85%`), and risk (`5–26`).
3. **Operating Thesis (`#approach`)**: 3-column architectural cards articulating how Venkatesh thinks about enterprise AI (*Name the operational gap*, *The harness is the product*, *Evaluation and guardrails decide*), directly linking to his `BeCurious` essays and legal AI research.
4. **Work (`#work`)**: full-width lead case (`Hypatos Composer`) with an **Interactive Pipeline Inspector** (`01`–`05`). All three cases frame decisions as `Business constraint / Architectural decision / Outcome` rather than task lists.
5. **Quotes (`#quotes`)**: 7/5 asymmetric elevated quote cards. Mobile keeps pull phrases visible with an expandable `Read full quote` / `Hide full quote` toggle.
6. **How we can work together (`#services`, stone band)**: 3 outcome-focused advisory/delivery rows with white `You get` cards, followed by a numbered 3-step starting path (`Diagnostic call`, `Architecture & risk sprint`, `Embedded delivery or advisory`).
7. **Research (`#research`)**: `"Why I never trust an untested AI demo"` narrative beside the COLIEE 2022 dumbbell chart (`30%–75%` axis ticks, vertical gridlines, `adversarial → standard` values, burnt-copper drop deltas). Below: 2×2 open-source showcase (`DocuAssist`, `Deep Research Agent`, `Pulse`, `Sparkbox`).
8. **Experience & Growth Timeline (`#experience`)**: unified section combining a horizontal 6-step **Growth Arc Strip** (`2013 → Present` stepped bars showing compounding scope), an order toggle (`Latest first` / `Growth story (2013 → Today)`) + `Expand all` control, a sticky left **Year Rail** (desktop), and a vertical progressive-disclosure spine with typed nodes (`current`, `industry`, `research`/`foundation`). Supports Proof Ledger hash deep-links (`#exp-twain`, `#exp-insaas`) with automatic expansion and keeps unconfirmed Hypatos draft metrics out of public view. Directly below: 3-column `Core technical stack` matrix.
9. **Background & Writing (`#about`)**: Education, Languages, and linked `BeCurious` essays accurately summarizing Venkatesh's published thinking.
10. **Close (`#contact`, dark band) & Footer**: `#111816` closing section (`"Start with the bottleneck"`), direct email, `Email me`, and dark `Copy email` action, anchored above a minimal footer.

## Rules

- Single source of truth: `src/data/profile.ts` powers both the portfolio and the printable A4 ATS resume (`#resume`).
- Zero fabricated metrics; unconfirmed Hypatos figures remain out of hero, proof ledger, and case headlines.
- Switching to `#resume` always resets scroll position to `y = 0`.
- Privacy by default: street address and phone stay hidden publicly and optional local-only in `#resume`.
- Accessibility: WCAG 2.2 AA contrast, `≥ 44px` tap targets, visible `:focus-visible` outlines, `aria-live` copy confirmation, keyboard-accessible pipeline inspector and mobile drawer, and `prefers-reduced-motion` support.
