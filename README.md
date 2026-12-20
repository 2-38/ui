English | [日本語](README.ja.md)

# `@kandotrun/ui`

Zero-dependency, strict-CSP CSS design system and AI agent UI skill for Kan Ninomiya's web tools — combining **Shadcn's crisp structure** with **Bootstrap 2's soft gloss** and **`txt`'s blue accent** (`send.2-38.com` / `giga-site.com` style).

## Highlights

- **Zero runtime dependencies**: Pure CSS (`css/kan-ui.css`), no external fonts, no CDN assets, no JS framework required.
- **Strict CSP & Trusted Types ready**: Zero inline `<style>`, zero `style=""` assumptions, zero `url()` in CSS (not even `data:` URIs). Works out of the box under `style-src 'self'` and `require-trusted-types-for 'script'`.
- **Light & Dark mode**: Follows OS `prefers-color-scheme` automatically, with manual override via `<html data-theme="light|dark">`.
- **WCAG AA contrast & accessibility**: Three-tier blue token discipline (`--kan-brand` for non-text marks, `--kan-accent` for links/text, `--kan-accent-fill` for glossy fills), 44px touch targets, `scroll-padding-top`, `forced-colors`, and `prefers-reduced-motion`.
- **AI Agent Skill included**: Drop [`skills/kan-ui/SKILL.md`](skills/kan-ui/SKILL.md) into any repo or agent prompt to build consistent UI immediately.

## Repository Layout

```text
css/
  tokens.css       # Colors, surfaces, borders, micro-gloss gradients, shadows, type, spacing, radii, motion
  base.css         # Minimal reset, focus rings, typography, links, monospace, reduced-motion guards
  components.css   # Buttons, cards, wells, form controls, tabs, dropzone, badges, alerts, toast, progress, dialog, copy box, JA/EN switcher, header/footer
  kan-ui.css       # Single-file bundle built from tokens + base + components
skills/
  kan-ui/SKILL.md  # AI agent UI implementation skill & strict-CSP / JA-EN / 375px checklists
docs/
  design-system.md # Design philosophy, light/dark architecture, and source provenance
preview/           # Interactive JA/EN + Light/Dark showcase & realistic mini-screen demos (strict CSP)
```

## Quick Start

### 1. Copy or install the stylesheet

Direct copy into a static app:
```html
<link rel="stylesheet" href="/css/kan-ui.css" />
```

Or install from GitHub in `package.json`:
```bash
npm install github:kandotrun/ui
```

Then import the bundle or individual layers:
```css
@import "@kandotrun/ui";
/* or individual files */
@import "@kandotrun/ui/css/tokens.css";
@import "@kandotrun/ui/css/base.css";
@import "@kandotrun/ui/css/components.css";
```

### 2. Toggle Light / Dark theme (optional)

Without `data-theme`, `@kandotrun/ui` follows the operating system preference. To override manually:

```js
document.documentElement.dataset.theme = "dark"; // or "light"
```

### 3. Use the AI Agent Skill

Reference [`skills/kan-ui/SKILL.md`](skills/kan-ui/SKILL.md) in your project's `AGENTS.md` or copy it into `.agents/skills/kan-ui/SKILL.md` so workers follow the exact tokens, markup recipes, and strict-CSP rules.

## Local Preview & Verification

```bash
npm install
npm run build      # Rebuild css/kan-ui.css from tokens + base + components
npm run check      # Verify bundle freshness, zero undefined CSS vars, zero url(), WCAG AA contrast, strict CSP
npm run preview    # Serve preview/ locally with strict CSP headers (http://127.0.0.1:4173)
npm test           # Run check + unit tests + Playwright E2E (1280px & 375px x JA/EN x Light/Dark)
```

## Feedback & Feature Requests

Both humans and AI agents can submit bug reports or feature requests through the unified intake (please do not include personal data, secrets, or credentials):

- Guide & API spec: https://kan.2-38.com/en/feedback
- Agent skill: https://kan.2-38.com/SKILL.md
- Public MCP: `https://kan.2-38.com/mcp` (`get_feedback_challenge` → `submit_feedback` with `project: "kandotrun/ui"`)

## License

[MIT](LICENSE)
