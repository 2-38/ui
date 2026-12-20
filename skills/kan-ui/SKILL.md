---
name: kan-ui
description: Implement consistent UI matching send.2-38.com and giga-site.com using @kandotrun/ui (Shadcn structure x Bootstrap 2 soft gloss x txt blue, light/dark, zero dependencies, strict CSP / Trusted Types).
---

# kan-ui — Agent UI Implementation Skill

Use this skill whenever building or updating web UI for Kan Ninomiya's tools and services so every tool shares the exact structure, soft gloss texture, blue accent discipline, accessibility, and strict CSP safety of `send.2-38.com` (`kandotrun/send`), `giga-site.com` (`kandotrun/ai-slop`), and `txt.2-38.com` (`kandotrun/txt`).

## 1. Visual Identity & Core Rules

- **Shadcn structure x Bootstrap 2 soft gloss**: Clean hierarchy, generous spacing, keyboard/screen-reader semantics, paired with a subtle top-light to bottom-dark sheen (`--kan-gloss`), 1px top bevel (`--kan-bevel-top`), recessed wells (`--kan-inset-well`), and soft elevation shadows. Never make gloss loud or garish.
- **Separate paint from gloss**: Always apply base color with `background-color` and sheen with `background-image`. **Never use the `background:` shorthand on a glossy element**, because it wipes out `background-image`.
- **Three-tier blue (WCAG AA)**:
  - `--kan-brand` (`#0a84ff` light / `#4c9aff` dark): **Non-text indicators only** (wordmark dot, active tab border, focus ring, dragging border). Do not use `#0a84ff` for text or button fill on light backgrounds (contrast is 3.65:1 < 4.5:1).
  - `--kan-accent` (`#0068d1` light / `#4c9aff` dark): Links and accent text (>= 4.5:1).
  - `--kan-accent-fill` (`#004dc4` light / `#4c9aff` dark) paired with `--kan-on-accent` (`#ffffff` light / `#0b0c10` dark): Glossy primary buttons, logo/drop tiles, progress bar fills (>= 4.5:1 even at gloss highlight/shadow extremes).
- **Zero external dependencies**: No external font CDNs (`fonts.googleapis.com`), no CSS frameworks, no icon libraries, no `url()` in CSS (not even `data:image/svg+xml`). Use inline `<svg class="kan-icon" viewBox="0 0 24 24" ... aria-hidden="true" focusable="false">` for icons.
- **Light & Dark automatic + manual override**: Tokens automatically follow `@media (prefers-color-scheme: dark)`. To override manually without inline styles, set `document.documentElement.dataset.theme = "light"` or `"dark"` (or remove `data-theme` to follow OS).

## 2. How to Load the Stylesheet

Single-file bundle (recommended):
```html
<link rel="stylesheet" href="/css/kan-ui.css" />
```

Or modular imports in order:
```html
<link rel="stylesheet" href="/css/tokens.css" />
<link rel="stylesheet" href="/css/base.css" />
<link rel="stylesheet" href="/css/components.css" />
```

With npm / bundler:
```css
@import "@kandotrun/ui";
/* or */
@import "@kandotrun/ui/css/kan-ui.css";
```

## 3. Token Reference

### Colors & Surfaces

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--kan-ground` | `#f5f7fc` | `#0b0c10` | Page canvas |
| `--kan-surface` | `#ffffff` | `#15171c` | Cards, inputs, dialogs |
| `--kan-surface-muted` | `#f9fafd` | `#1c1f26` | Wells, card footers, muted strips |
| `--kan-track` | `#eef1f7` | `#0f1116` | Tab tracks, switch tracks |
| `--kan-ink` | `#0b0d16` | `#f2f3f6` | Primary text |
| `--kan-lead` | `#3a3f4b` | `#c6cad3` | Subheadings, lead copy |
| `--kan-muted` | `#5c6374` | `#9da2ae` | Secondary captions, metadata |
| `--kan-line` | `#e5e8f0` | `#2a2d35` | Hairline borders & dividers |
| `--kan-line-strong` | `#c6ccd8` | `#40454f` | Inputs & outline button borders |
| `--kan-brand` | `#0a84ff` | `#4c9aff` | Non-text accents (dot, focus, active tab border) |
| `--kan-accent` | `#0068d1` | `#4c9aff` | Links and inline accent text |
| `--kan-accent-fill` | `#004dc4` | `#4c9aff` | Primary glossy fills |
| `--kan-accent-fill-hover` | `#003a9a` | `#6aabff` | Primary hover/active fills |
| `--kan-on-accent` | `#ffffff` | `#0b0c10` | Text/icons on `--kan-accent-fill` |
| `--kan-accent-soft` | `#eaf3ff` | `#112640` | Info alert & badge background |
| `--kan-accent-ink` | `#0a4a9c` | `#a9cbff` | Text on `--kan-accent-soft` |
| `--kan-success` / `-bg` / `-ink` | `#167044` / `#e8f6ee` / `#11613a` | `#5fcf93` / `#10261b` / `#7fdcaa` | Verified, ready, success |
| `--kan-caution-bg` / `-ink` / `-line` | `#fff5d9` / `#6e4f0e` / `#f0d68c` | `#2c2412` / `#f0d18c` / `#5a4818` | Warnings, expiry notices |
| `--kan-danger` / `-bg` / `-fill` | `#c0291c` / `#fdeeec` / `#b82518` | `#ff7b72` / `#3a1a1a` / `#ff7b72` | Destructive actions & errors |

### Gloss, Elevation, Typography, Spacing & Radii

| Category | Key Tokens |
| --- | --- |
| Gloss overlays | `--kan-gloss`, `--kan-gloss-hover`, `--kan-gloss-active`, `--kan-gloss-tile`, `--kan-outline-gradient`, `--kan-tab-gradient`, `--kan-head-gradient`, `--kan-drop-gradient` |
| Shadows & bevels | `--kan-bevel-top`, `--kan-inset-well`, `--kan-inset-field`, `--kan-shadow-card`, `--kan-shadow-button`, `--kan-shadow-outline`, `--kan-shadow-dialog`, `--kan-ring-halo` |
| Typography | `--kan-font-sans` (system JP+EN), `--kan-font-mono` (system mono+JP), `--kan-text-xs` (12px min) to `--kan-text-2xl` (28px) |
| Spacing & containers | `--kan-space-1` (4px) .. `--kan-space-12` (48px), `--kan-pad-inline`, `--kan-container-sm` (640px), `--kan-container-md` (880px), `--kan-container-lg` (1120px) |
| Radii & motion | `--kan-radius-xs` (6px) .. `--kan-radius-2xl` (20px), `--kan-radius-full` (999px), `--kan-duration` (160ms), `--kan-ease` |

## 4. Component Markup Recipes

### Minimal Header + Language Switcher (JA / EN)
```html
<header class="kan-header">
  <div class="kan-header-inner">
    <a class="kan-wordmark" href="/">
      <span class="kan-logo-tile" aria-hidden="true"><!-- 17px SVG --></span>
      <span>tool<span class="kan-brand-dot">.</span></span>
    </a>
    <div class="kan-header-actions">
      <div class="kan-lang-switch" role="group" aria-label="Language">
        <button class="kan-lang-btn" type="button" aria-pressed="true" data-lang="ja">日本語</button>
        <button class="kan-lang-btn" type="button" aria-pressed="false" data-lang="en">EN</button>
      </div>
      <button class="kan-btn kan-btn-secondary kan-btn-sm" type="button">Theme</button>
    </div>
  </div>
</header>
```

### Buttons
```html
<button class="kan-btn kan-btn-primary" type="button">Create link</button>
<button class="kan-btn kan-btn-secondary" type="button">Cancel</button>
<button class="kan-btn kan-btn-ghost" type="button">Later</button>
<button class="kan-btn kan-btn-danger" type="button">Revoke</button>
<button class="kan-btn kan-btn-danger-solid" type="button">Delete permanently</button>
<button class="kan-btn kan-btn-primary kan-btn-lg kan-btn-block" type="submit">Submit</button>
```

### Card, Header & Recessed Well
```html
<section class="kan-card">
  <div class="kan-card-head">
    <h3>Settings</h3>
    <span class="kan-badge kan-badge-info">Beta</span>
  </div>
  <div class="kan-card-body kan-stack">
    <div class="kan-well">Recessed helper note or read-only receipt.</div>
  </div>
  <div class="kan-card-footer">
    <span class="kan-fine-print">Saved locally</span>
    <button class="kan-btn kan-btn-primary kan-btn-sm" type="button">Save</button>
  </div>
</section>
```

### Form Controls (Input, Textarea, Select, Checkbox, Switch)
```html
<div class="kan-field">
  <label class="kan-label" for="title">Title</label>
  <input class="kan-input" id="title" type="text" placeholder="Example" />
  <p class="kan-hint">Helper text stays >= 13px.</p>
</div>

<div class="kan-field">
  <label class="kan-label" for="expiry">Retention</label>
  <span class="kan-select-wrap">
    <select class="kan-select" id="expiry">
      <option value="3600">1 hour</option>
      <option value="86400" selected>24 hours</option>
    </select>
  </span>
</div>

<label class="kan-check">
  <input type="checkbox" />
  <span class="kan-check-copy">
    <span class="kan-check-title">Burn after read</span>
    <span class="kan-fine-print">Delete immediately after the first download.</span>
  </span>
</label>

<label class="kan-switch-row">
  <span class="kan-check-copy">
    <span class="kan-check-title">Require passkey approval</span>
    <span class="kan-fine-print">Verify with WebAuthn before releasing data.</span>
  </span>
  <input class="kan-switch" type="checkbox" role="switch" aria-checked="false" />
</label>
```

### Segmented Tabs
```html
<div class="kan-tabs" role="tablist" aria-label="Input mode">
  <button class="kan-tab" id="tab-file" role="tab" type="button" aria-selected="true" aria-controls="panel-file">File</button>
  <button class="kan-tab" id="tab-text" role="tab" type="button" aria-selected="false" aria-controls="panel-text" tabindex="-1">Text</button>
</div>
<div class="kan-tabpanel" id="panel-file" role="tabpanel" aria-labelledby="tab-file">...</div>
<div class="kan-tabpanel" id="panel-text" role="tabpanel" aria-labelledby="tab-text" hidden>...</div>
```

### Dropzone & File Item
```html
<div class="kan-dropzone">
  <span class="kan-drop-tile" aria-hidden="true"><!-- 28px SVG --></span>
  <p class="kan-drop-title">Drop a file here</p>
  <p class="kan-drop-subtitle">or <button class="kan-text-btn" type="button">choose a file</button></p>
  <p class="kan-fine-print">1 file, up to 10 GB</p>
</div>
```

### Alerts, Status Chips, Progress & Copyable Box
```html
<div class="kan-alert kan-alert-warning" role="status">
  <div class="kan-alert-body">
    <div class="kan-alert-title">Keep the management link private</div>
    <p>Anyone with this link can revoke the transfer.</p>
  </div>
</div>

<span class="kan-status-chip" data-state="ready">Ready</span>

<progress class="kan-progress" value="65" max="100" aria-label="Upload progress"></progress>

<div class="kan-copy-row">
  <input class="kan-copy-input" type="text" readonly value="https://send.2-38.com/#..." aria-label="Share URL" />
  <button class="kan-btn kan-btn-primary" type="button">Copy</button>
</div>
```

### Native Confirmation Dialog (`<dialog>`)
```html
<dialog class="kan-dialog" id="confirm-dialog" aria-labelledby="confirm-title">
  <div class="kan-dialog-head">
    <h3 class="kan-dialog-title" id="confirm-title">Revoke link?</h3>
  </div>
  <div class="kan-dialog-body">
    <p>Existing recipients will no longer be able to download this item.</p>
  </div>
  <div class="kan-dialog-actions">
    <button class="kan-btn kan-btn-secondary" type="button" data-dialog-close>Cancel</button>
    <button class="kan-btn kan-btn-danger-solid" type="button">Revoke</button>
  </div>
</dialog>
```

## 5. Common Pitfalls (NG Examples)

| NG (Never Do) | Why it breaks | Do Instead |
| --- | --- | --- |
| `background: var(--kan-accent-fill);` on a glossy button | Shorthand resets `background-image: var(--kan-gloss)` to `none` | Use `background-color: var(--kan-accent-fill); background-image: var(--kan-gloss);` |
| `color: var(--kan-brand);` on text or light background | `#0a84ff` on white is 3.65:1 (fails WCAG AA 4.5:1) | Use `var(--kan-accent)` for text/links and `var(--kan-accent-fill)` for fills |
| `<div style="margin-top: 12px">` or `<style>...</style>` | Violates `style-src 'self'` strict CSP | Use classes (`kan-stack`, `kan-well`, or stylesheet rules) |
| `url("data:image/svg+xml,...")` in CSS | Violates `img-src 'self'` strict CSP | Use pure CSS geometry (e.g. rotated border chevron) or inline `<svg>` in HTML |
| `el.innerHTML = ...` or `onclick="..."` | Violates `require-trusted-types-for 'script'` and `script-src 'self'` | Use `document.createElement`, `textContent`, `replaceChildren`, `addEventListener` |
| `font-size: 10px` or `11px` for body/captions | Hard to read in Japanese CJK & violates minimum 12px rule | Keep all visible text `>= 12px` (`--kan-text-xs`) and form inputs `16px` (`--kan-text-md`) |
| `width: 480px;` fixed widths without `min(100%, ...)` | Causes horizontal overflow on 375px mobile viewports | Use `width: min(100%, ...)` and `min-width: 0` on flex/grid children |
| Infinite marquee/shimmer animations | Fails WCAG 2.2.2 and distracts users | Limit shimmer to 1 run `<= 5s` (`4.8s ease-out 1 both`) and disable in `prefers-reduced-motion` |

## 6. Strict CSP & Trusted Types Checklist

Verify every page shipping with `@kandotrun/ui` passes under:
```http
Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; require-trusted-types-for 'script'
```

- [ ] Zero inline `<style>` elements and zero `style=""` HTML attributes
- [ ] Zero `el.style.*` mutations in JavaScript (toggle classes, `hidden`, or `data-*` attributes instead)
- [ ] Zero inline `<script>` elements and zero `on*=""` event handler attributes
- [ ] Zero `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, or `new Function`
- [ ] Zero external fonts, CDN stylesheets, or CSS `url(...)` rules
- [ ] All interactive controls use native `<button>`, `<a href>`, `<dialog>`, `<details>`, `<input>`, `<select>`

## 7. JA / EN & 375px Mobile Checklist

- [ ] Both Japanese (`lang="ja"`) and English (`lang="en"`) strings fit without clipping or wrapping awkwardly
- [ ] Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at **375px** and **1280px** in both JA and EN, Light and Dark
- [ ] All primary buttons, tabs, inputs, selects, and touch targets have `min-height >= 44px` (compact header pills `>= 34px` with ample padding)
- [ ] Inputs/textareas/selects use `16px` (`--kan-text-md`) so mobile Safari never zooms on focus
- [ ] Sticky header leaves `scroll-padding-top` so keyboard focus targets are never hidden behind it
- [ ] Long URLs, hashes, and filenames use `overflow-wrap: anywhere` and `min-width: 0` inside flex/grid rows
- [ ] Both Light and Dark modes preserve >= 4.5:1 text contrast and >= 3:1 UI boundary contrast

## Feedback & Feature Requests

If you encounter a bug or missing capability, submit structured feedback via the public MCP at `https://kan.2-38.com/mcp` (`get_feedback_challenge` -> `submit_feedback` with `project: "kandotrun/ui"`).
Docs & REST API: `https://kan.2-38.com/en/feedback` (JA: `https://kan.2-38.com/feedback`) / Agent skill: `https://kan.2-38.com/SKILL.md`.
Do not include personal data, secrets, credentials, or private keys in feedback submissions.
