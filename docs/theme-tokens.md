# Theme Tokens Guide

## Scope
This project uses a 2-theme token system for visual consistency across:
- `dark` (default) — near-black canvas, light ink text, one blue for interaction
- `light` — white canvas, ink text, the same single blue

The active theme is applied via `data-theme` on the root html element. Legacy `warm` storage values migrate to `light`. Press `d` anywhere to switch (`components/ThemeShortcut.tsx`).

## Palette: monochrome editorial (ADR-097)

- **Ink primitives** (`--jop-color-ink-{0..100}`) — 0 is white, 100 is near-black. Every surface, text and border role maps here.
- **Blue primitives** (`--jop-color-blue-{30,60,70,80}`) — the only hue. Reserved for interaction: links, focus, primary fills, progress. All `--jop-accent-*` tokens resolve to it.
- **Gradients** are flattened to single-stop `linear-gradient(c 0%, c 100%)` so `background` consumers keep working without refactors.
- **Emphasis** (`--jop-bg-emphasis`) is the primary CTA fill: ink on light, inverted (light fill, ink text) on dark.
- **Contrast:** lowest text pair is 5.7:1 (dark subtle on surface). Run the contrast check in ADR-097 when changing values.
- Legacy primitives (sage, cream, lavender, forest, violet, teal, slate) stay defined for rollback but are not referenced by decision tokens.

## Token Tiers
Use two tiers only:

1. **Primitives**: `--jop-color-{hue}-{step}`
   - Examples: `--jop-color-sage-40`, `--jop-color-lavender-50`, `--jop-color-slate-20`

2. **Decision tokens**: `--jop-{category}-{intent}-{state?}`
   - Examples: `--jop-text-primary`, `--jop-border-default`, `--jop-fill-impact-gradient`

Do not consume primitives directly in components. Components should only reference decision tokens (or compatibility aliases).

## Gradient tokens

| Token | Light theme use |
|-------|-----------------|
| `--jop-fill-neutral-gradient` | Page canvas wash (`body`) |
| `--jop-fill-impact-gradient` | Metric badges, impact summary chips |
| `--jop-fill-accent-gradient` | Image chrome (`--asset-chrome-gradient`) |
| `--jop-fill-brand-gradient` | Forest CTA / interactive fills |

## Compatibility Aliases
Legacy aliases are preserved in `app/globals.css`:
- `--bg`, `--fg`, `--border`, `--surface`, etc.
- `--asset-chrome-gradient` → `--jop-fill-accent-gradient`
- These map to `jop` decision tokens to keep existing inline styles stable.

New code should prefer decision tokens first, then aliases only when needed for consistency with existing files.

## Rules for Contributors
- No raw hex/rgb/rgba in TSX inline styles for themed UI.
- No theme-specific branching in components when a token can express it.
- Keep token names stable across themes; only values change per theme block.
- Use gradient decision tokens for all reusable gradients.

## Migration Checklist
- [ ] Add primitive values to `:root`.
- [ ] Add/update `:root[data-theme="light"]` and `:root[data-theme="dark"]`.
- [ ] Map compatibility aliases.
- [ ] Replace hardcoded colors in components/pages with decision tokens.
- [ ] Verify all pages in both themes.

## Interaction + Hierarchy Checklist
- [ ] Theme control uses accessible semantics (`radiogroup`/`radio` or equivalent) with keyboard arrow support.
- [ ] Theme changes persist to `localStorage` and update `data-theme` on `html`.
- [ ] Mobile navigation state closes on route transitions.
- [ ] Focus-visible behavior is equivalent to hover cues for interactive controls.
- [ ] Each page has one primary `h1`; sections progress with consistent `h2`/`h3` structure.
- [ ] Landmark labels (`aria-label`) are present for major navigation and metric regions.

## QA Matrix
- **Themes:** `light`, `dark`
- **Pages:** `/`, `/work`, `/work/[slug]`, `/about`, `/thinking`, `not-found`
- **Breakpoints:** desktop, `<=900px`, `<=640px`
- **Flows:** first load, refresh persistence, route change, theme switch while mobile menu is open, keyboard-only navigation

## See also
- **[Figma JOP structure](./figma-jop-structure.md)** — auto layout, atomic **Atom / Mol / Org / Section / Page** naming, and Figma variable paths that mirror `--jop-*` tokens.
- **[ADR-097](./adrs/ADR-097-monochrome-editorial-reskin.md)** — monochrome editorial values (supersedes ADR-070 palette).
- **[ADR-070](./adrs/ADR-070-soft-light-theme-framer-palette.md)** — warm removal and Framer palette adoption (values superseded).
