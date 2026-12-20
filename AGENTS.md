# `@kandotrun/ui`: Agent Guide

## Goal
Maintain the shared, zero-dependency CSS design system (`css/`) and AI agent UI skill (`skills/kan-ui/SKILL.md`) for Kan Ninomiya's web tools (`send.2-38.com` / `giga-site.com` / `txt.2-38.com` style). This repository is public.

## Core Invariants
- **Zero runtime dependencies**: No external font CDNs, no CSS frameworks, no third-party runtime scripts.
- **Strict CSP & Trusted Types**: Never add CSS `url(...)` (including `data:` URIs), `@import`, `@font-face`, inline `<style>`, `style=""`, inline `<script>`, `on*=""`, `innerHTML`, or `el.style.*` mutations in `css/` or `preview/`.
- **Paint vs. gloss separation**: On glossy surfaces, always use `background-color` + `background-image`. Never use `background:` shorthand on a glossy selector.
- **WCAG AA contrast**: Preserve the 3-tier blue split (`--kan-brand` for non-text marks only; `--kan-accent` for links/text; `--kan-accent-fill` + `--kan-on-accent` for glossy fills) in both Light and Dark themes.
- **Bundle sync**: Edit `css/tokens.css`, `css/base.css`, or `css/components.css`, then run `npm run build` to regenerate `css/kan-ui.css`. Never hand-edit `css/kan-ui.css`.

## Verification Gate
Before pushing or finishing any change:
1. `npm run build`
2. `npm run check`
3. `npm run test:unit`
4. `npm run test:e2e` (verifies 1280px & 375px × JA/EN × Light/Dark with zero horizontal overflow, zero console errors, zero CSP violations, and interactive behavior)
5. Never commit temporary screenshot artifacts (`preview-screenshots/`, `test-results/`, `playwright-report/`).
