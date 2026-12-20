# Design System Architecture (`@kandotrun/ui`)

`@kandotrun/ui` unifies the UI of Kan Ninomiya's web tools around a single, zero-dependency, strict-CSP stylesheet extracted directly from three production repositories:

- **`giga-site.com` (`kandotrun/ai-slop`)** — "Shadcn structure × Bootstrap 2 soft gloss"
- **`send.2-38.com` (`kandotrun/send`)** — Blue 3-tier WCAG AA token system, strict CSP (zero `url()`), dark mode, accessibility guards, and form/transfer components
- **`txt.2-38.com` (`kandotrun/txt`)** — Minimal whitespace discipline, `#0a84ff` / `#4c9aff` blue accent, native `<dialog>` / toast / monospace conventions, and Trusted Types strict CSP

---

## 1. Design Philosophy

### Structure from Shadcn
- Crisp 1px hairlines (`--kan-line`), clear typographic hierarchy, generous padding, and predictable spacing steps (`4px` to `48px`).
- Native semantic HTML first: `<button>`, `<dialog>`, `<details>`, `<progress>`, `role="tablist"`, `role="switch"`.
- Keyboard focus rings (`:focus-visible`) are always visible and never suppressed; sticky headers pair with `scroll-padding-top` (WCAG 2.4.11).

### Soft Gloss from Bootstrap 2 (`giga-site` / `send`)
- Instead of flat cards and buttons, primary surfaces carry a subtle top-light to bottom-dark sheen (`--kan-gloss`), a 1px top inner highlight (`--kan-bevel-top`), and a soft low shadow.
- Interactive controls respond physically: `-1px` lift with brighter gloss on hover, `+1px` press with inverted inset shadow (`--kan-gloss-active`) on active.
- Secondary/helper regions sit slightly recessed (`--kan-inset-well`) so users can distinguish primary actions, elevated cards, and passive metadata at a glance.
- **Color-independent gloss rule**: Paint always lives in `background-color` and gloss always lives in `background-image`. Never use the `background:` shorthand on glossy elements, or the sheen disappears.

### Minimal Discipline & Strict Security from `txt` / `send`
- Zero external fonts or CDNs: system Japanese + Latin stacks (`Hiragino Sans`, `Yu Gothic UI`, `Noto Sans JP`, `system-ui`) and system monospace (`ui-monospace`, `SFMono-Regular`, `Menlo`, `Consolas`).
- Zero `url(...)` in CSS (no `@font-face`, no `data:image/svg+xml` masks). Custom `<select>` arrows are drawn with pure CSS rotated borders.
- Zero inline `<style>` or `style=""` assumptions; every state toggles via classes, `[hidden]`, `[aria-*]`, or `[data-*]` so apps run cleanly under `style-src 'self'` and `require-trusted-types-for 'script'`.

---

## 2. Provenance Mapping

| Element | Extracted From | How `@kandotrun/ui` Unifies It |
| --- | --- | --- |
| Tactile gloss overlay (`22% white -> 0% -> 18% black`), top bevel, recessed well, subtle card header gradient | `kandotrun/ai-slop` (`DESIGN.md`, `src/client/styles/app.css`) | Standardized as `--kan-gloss*`, `--kan-bevel-top`, `--kan-inset-well`, `--kan-head-gradient` |
| 3-tier WCAG AA blue (`#0a84ff` non-text, `#0068d1` text, `#004dc4` light fill / `#4c9aff` + `#0b0c10` dark fill) | `kandotrun/send` (`docs/plans/2026-10-16-giga-style.md`, `src/web/style.css`) | Canonical palette in `css/tokens.css`, verified programmatically in `scripts/check-css.mjs` |
| Sticky translucent header, dark announce strip, 4.8s 1-shot hero shimmer, dropzone, copy row, collapsible details, forced-colors & reduced-motion | `kandotrun/send` (`src/web/style.css`) | Generalized into `.kan-header`, `.kan-announce`, `.kan-hero-shimmer`, `.kan-dropzone`, `.kan-copy-row`, `.kan-details` |
| Minimal whitespace, `#0a84ff` / `#4c9aff` blue identity, native `<dialog>`, floating pill `.toast`, strict CSP / Trusted Types | `kandotrun/txt` (`apps/web/static/styles.css`, `_headers`) | Unified into `--kan-pad-inline`, `.kan-dialog`, `.kan-toast`, and strict CSP verification suite |

---

## 3. Light & Dark Mode Architecture

`css/tokens.css` defines tokens in three layers:
1. `:root` — Light theme defaults with `color-scheme: light dark`.
2. `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }` — Automatic OS dark mode whenever the host app does not force light mode.
3. `:root[data-theme="dark"]` and `:root[data-theme="light"]` — Explicit runtime toggle without inline styles.

Why the dark primary fill switches text color (`#0b0c10` on `#4c9aff`):
- In light mode, `#004dc4` with white text maintains >= 4.5:1 even at the brightest `22%` white gloss point.
- In dark mode, `#4c9aff` with `#0b0c10` dark ink maintains >= 4.5:1 even at the darkest `18%` black gloss edge, matching `txt`'s dark accent brightness without washing out contrast.

---

## 4. When to Use Each Layout Pattern

1. **Form / Transfer Tools (`kan-container-sm`, 640px)** — Single-focus tools like `send.2-38.com`: announcement strip, minimal sticky header, optional shimmer hero, elevated `.kan-card` with segmented tabs, dropzone or textarea, option row, and full-width `.kan-btn-primary.kan-btn-lg`.
2. **Stream / Feed / Note Tools (`kan-container-md`, 880px)** — Minimal compose card at top, compact filter `.kan-segment`, chronological list of `.kan-panel` or `.kan-card` entries with `.kan-status-chip` and `.kan-badge`.
3. **Settings / Management Surfaces (`kan-container-md` / `kan-container-lg`)** — Grouped `.kan-card` sections with `.kan-card-head`, `.kan-switch-row` toggles, `.kan-kv-list` metadata receipts, and destructive actions guarded by a native `<dialog class="kan-dialog">` using `.kan-btn-danger-solid`.
