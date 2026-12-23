import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { buildBundle } from "../scripts/build-css.mjs";
import { hasSuppressedOutline } from "../scripts/check-css.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (rel) => readFileSync(resolve(root, rel), "utf8");

test("css/kan-ui.css matches built output of tokens + base + components", () => {
  assert.equal(read("css/kan-ui.css"), buildBundle());
});

test("package.json has zero runtime dependencies and valid CSS exports", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.dependencies, undefined);
  for (const [, target] of Object.entries(pkg.exports)) {
    assert.ok(existsSync(resolve(root, target)), `export target missing: ${target}`);
  }
});

test("CSS sources contain zero external URLs, url(), @import, or @font-face", () => {
  for (const file of [
    "css/tokens.css",
    "css/base.css",
    "css/components.css",
    "css/kan-ui.css",
    "preview/preview.css",
  ]) {
    const stripped = read(file).replace(/\/\*[\s\S]*?\*\//g, "");
    assert.doesNotMatch(stripped, /\burl\s*\(/i, `${file} contains url()`);
    assert.doesNotMatch(stripped, /@import\b/i, `${file} contains @import`);
    assert.doesNotMatch(stripped, /@font-face\b/i, `${file} contains @font-face`);
    assert.doesNotMatch(stripped, /https?:\/\//i, `${file} contains http(s)://`);
  }
});

test("glossy components separate background-color from background-image", () => {
  const components = read("css/components.css").replace(/\/\*[\s\S]*?\*\//g, "");
  for (const cls of [".kan-btn-primary", ".kan-btn-danger-solid", ".kan-logo-tile", ".kan-drop-tile"]) {
    const escaped = cls.replace(".", "\\.");
    const match = components.match(new RegExp(`${escaped}\\s*\\{([^}]+)\\}`));
    assert.ok(match, `Missing selector ${cls}`);
    const body = match[1];
    assert.match(body, /background-color\s*:/, `${cls} missing background-color`);
    assert.match(body, /background-image\s*:\s*var\(--kan-gloss/, `${cls} missing gloss layer`);
    assert.doesNotMatch(body, /(^|[;\s])background\s*:/, `${cls} must not use background shorthand`);
  }
});

test("skills/kan-ui/SKILL.md and docs/design-system.md document core invariants", () => {
  const skill = read("skills/kan-ui/SKILL.md");
  assert.match(skill, /--kan-brand/);
  assert.match(skill, /--kan-accent-fill/);
  assert.match(skill, /require-trusted-types-for 'script'/);
  assert.match(skill, /375px/);

  const doc = read("docs/design-system.md");
  assert.match(doc, /send\.2-38\.com/);
  assert.match(doc, /giga-site\.com/);
  assert.match(doc, /txt\.2-38\.com/);
});

test("focus-visible rules preserve forced-colors outlines and switch has forced-colors states", () => {
  const components = read("css/components.css").replace(/\/\*[\s\S]*?\*\//g, "");
  for (const blockMatch of components.matchAll(/([^{}]+)\{([^{}]+)\}/g)) {
    const selector = blockMatch[1].trim();
    const body = blockMatch[2];
    if (/:focus-visible\b/.test(selector)) {
      assert.equal(
        hasSuppressedOutline(body),
        false,
        `${selector} must preserve a forced-colors-visible outline`,
      );
    }
  }
  // Verify outline suppression helper permits non-zero fractional widths and color functions
  // while rejecting zero/none outline declarations.
  for (const allowed of [
    "outline: 2px solid transparent; outline-offset: 2px;",
    "outline: 0.125rem solid transparent;",
    "outline: .125rem solid transparent;",
    "outline: 2px solid rgb(0 0 0);",
    "outline-offset: 0;",
  ]) {
    assert.equal(hasSuppressedOutline(allowed), false, `Expected allowed declaration: ${allowed}`);
  }
  for (const suppressed of [
    "outline: none;",
    "outline: 0;",
    "outline: 0px;",
    "outline: 0rem;",
    "outline: 0.0px solid transparent;",
    "outline: .0rem solid transparent;",
    "outline: 0 solid transparent;",
    "outline: 2px none transparent;",
    "outline: 0px !important;",
    "outline-style: none;",
    "outline-width: 0;",
  ]) {
    assert.equal(hasSuppressedOutline(suppressed), true, `Expected suppressed declaration: ${suppressed}`);
  }

  const forcedMatch = components.match(/@media\s*\(forced-colors:\s*active\)\s*\{([\s\S]*?)\n\}/);
  assert.ok(forcedMatch, "Missing @media (forced-colors: active) block");
  assert.match(forcedMatch[1], /\.kan-switch:checked\b/, "forced-colors block must style .kan-switch:checked");
  assert.match(forcedMatch[1], /\.kan-switch:checked::before\b/, "forced-colors block must style .kan-switch:checked::before");
});

test("kan-dialog bounds height to viewport, gates flex layout on [open], and scrolls body", () => {
  const components = read("css/components.css").replace(/\/\*[\s\S]*?\*\//g, "");

  const dialogMatch = components.match(/\.kan-dialog\s*\{([^}]+)\}/);
  assert.ok(dialogMatch, "Missing .kan-dialog rule");
  assert.match(dialogMatch[1], /max-height\s*:\s*calc\(100dvh\s*-\s*32px\)/);
  assert.doesNotMatch(
    dialogMatch[1],
    /\bdisplay\s*:/,
    ".kan-dialog must not set display unconditionally (would reveal closed <dialog>)",
  );

  const openDialogMatch = components.match(/\.kan-dialog\[open\]\s*\{([^}]+)\}/);
  assert.ok(openDialogMatch, "Missing .kan-dialog[open] rule");
  assert.match(openDialogMatch[1], /display\s*:\s*flex/);
  assert.match(openDialogMatch[1], /flex-direction\s*:\s*column/);

  const headMatch = components.match(/\.kan-dialog-head\s*\{([^}]+)\}/);
  assert.ok(headMatch, "Missing .kan-dialog-head rule");
  assert.match(headMatch[1], /flex-shrink\s*:\s*0/);

  const bodyMatch = components.match(/\.kan-dialog-body\s*\{([^}]+)\}/);
  assert.ok(bodyMatch, "Missing .kan-dialog-body rule");
  assert.match(bodyMatch[1], /min-height\s*:\s*0/);
  assert.match(bodyMatch[1], /overflow-y\s*:\s*auto/);
  assert.match(bodyMatch[1], /overscroll-behavior\s*:\s*contain/);

  const actionsMatch = components.match(/\.kan-dialog-actions\s*\{([^}]+)\}/);
  assert.ok(actionsMatch, "Missing .kan-dialog-actions rule");
  assert.match(actionsMatch[1], /flex-shrink\s*:\s*0/);
});

test("footer links keep a 24px minimum target height (WCAG 2.5.8)", () => {
  const components = read("css/components.css").replace(/\/\*[\s\S]*?\*\//g, "");
  const linkMatch = components.match(/\.kan-footer-links a\s*\{([^}]+)\}/);
  assert.ok(linkMatch, "Missing .kan-footer-links a rule");
  assert.match(linkMatch[1], /display\s*:\s*inline-flex/);
  assert.match(linkMatch[1], /align-items\s*:\s*center/);
  assert.match(linkMatch[1], /min-height\s*:\s*24px/);
});
