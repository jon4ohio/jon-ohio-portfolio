# ADR-097: Monochrome Editorial Reskin (Token Values, Inter, Site Chrome)

## Status
**Status:** Proposed  
**Date:** 2026-12-03  
**Decision Maker(s):** John Ohio (Owner/Maintainer)  
**Supersedes:** ADR-070 palette values (sage / lavender / forest light theme); dark slate + violet values  
**Amends:** ADR-084 (marketing shell visual layer; IA unchanged)

## Context

The site's visual layer has two palettes with different personalities: dark slate + violet/teal gradients, and a Framer-inspired sage/lavender light theme (ADR-070). Neither reads as the restrained, text-first editorial register that suits a systems-focused design lead. Several accent tokens (`accent-orange`, `accent-blue`, `accent-green`) carry different hues with no semantic difference between them.

The reference pattern is a minimalist personal site (kingsleyukeje.com): black and white, one blue reserved for interaction, Inter, a keyboard theme shortcut, a live location/time footer, and a colophon. The pattern is adopted here, not the layout or content. Case-study structure, copy, IA and the Anchor landing are not touched.

**In scope:** Theme token values, typeface, footer metadata line, `d` theme shortcut, `/colophon` route.  
**Out of scope:** Case-study content or layout, homepage IA, the Anchor landing (`/anchor/**` keeps its own navy product chrome and fonts), token names.

## Decision Drivers

- Reskin must be a value change: no token renames, no component refactors (validates the two-tier token contract).
- WCAG AA for every text and interactive pair in both themes.
- One accent hue with one meaning: interaction.
- Minimal dependencies; no runtime font fetch from third parties.

## Options Considered

### Option A: Keep current palettes
- **Pros:** No work. **Cons:** Two unrelated visual identities; decorative gradients compete with evidence imagery.
- **Notes:** Rejected.

### Option B: Rebuild the site from scratch in the reference style
- **Pros:** Clean slate. **Cons:** Throws away ADR-083/084 shell and case-study work; a near-copy of another designer's site is a reputational risk.
- **Notes:** Rejected.

### Option C: Swap decision-token values + small chrome additions *(chosen)*
- **Description:** New primitives (`--jop-color-ink-*`, `--jop-color-blue-*`). Light and dark decision tokens re-pointed. Gradients flattened to single-stop `linear-gradient(c, c)` so every `background` consumer keeps working. Inter (variable) self-hosted via `@fontsource-variable/inter`. Add `ThemeShortcut`, `FooterMeta`, `/colophon`.
- **Pros:** Every component follows automatically; reversible by restoring values.
- **Cons:** Legacy primitives (sage, violet, etc.) remain defined but unused by decision tokens.
- **Notes:** Chosen.

## Decision

**We will use Option C.**

| Role | Light | Dark |
|------|-------|------|
| Canvas | `#ffffff` | `#0a0a0a` |
| Surface / subtle | `#f6f6f6` / `#ededed` | `#141414` / `#1f1f1f` |
| Text primary | `#0f0f0f` | `#f2f2f2` |
| Text muted | `#575757` (7.2:1 on canvas) | `#a6a6a6` (8.1:1) |
| Accent (all `accent-*`) | `#0b57d0` (6.4:1) | `#7eb0ff` (9.0:1) |
| Brand fill (buttons) | `#0b57d0`, white text 6.4:1 | `#0b57d0`, white text 6.4:1 |
| Emphasis (primary CTA) | ink `#0f0f0f`, white text | inverted: `#f2f2f2`, ink text |

- Evidence image chrome (`--jop-asset-chrome-lavender-gradient`, name kept for stability) becomes a neutral grey frame.
- `d` toggles theme globally (ignored in inputs or with modifiers); syncs `ThemeToggle` instances via the existing `storage` event path.
- Footer meta line: Abuja, coordinates, live WAT clock (client-only render), shortcut hint (hidden on touch), Colophon link.
- Weather readout from the reference is not adopted (third-party API dependency for decoration).

## Consequences

### Positive
- Single visual identity; imagery carries colour, chrome does not.
- Fixes the pre-existing light-theme toggle contrast failure noted in `AGENTS.md`.
- `/colophon` doubles as evidence of the token architecture.

### Negative / Trade-offs
- Loses the warmer light palette some reviewers may have preferred.
- One new dependency (`@fontsource-variable/inter`, static font files).

### Operational Impact
- `docs/theme-tokens.md` updated; `AGENTS.md` a11y caveat removed.
- **Rollback:** Revert `app/globals.css` decision blocks and the font import; chrome additions are independent.

### Risks

| Risk | Likelihood | Impact | Mitigation | Owner/Role | Review Trigger |
|------|-----------|--------|------------|------------|----------------|
| Hardcoded colours in case-study diagrams clash with monochrome | Low | Low | Audited: 7 raw colours outside tokens, none in shell | Owner | Visual QA on each case study |
| Flat gradients look heavier on large bands | Low | Low | Bands use surface tokens, not brand fill | Owner | Preview review |

## Review Schedule

- **Next review:** After the preview deploy is reviewed in both themes, or three months from Accept date  
- **Review owner:** John Ohio (Owner/Maintainer)

## Related ADRs

- ADR-070 — superseded palette values
- ADR-084 — amended: visual layer only
- ADR-083 — unchanged: case-study editorial structure

## References

- Implementation: `app/globals.css`, `app/layout.tsx`, `components/ThemeShortcut.tsx`, `components/FooterMeta.tsx`, `components/Footer.tsx`, `components/SiteShell.tsx`, `app/colophon/page.tsx`, `lib/sitemapEntries.ts`, `tests/a11y/routes.spec.ts`
