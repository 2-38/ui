#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildBundle } from "./build-css.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const errors = [];

function readText(relPath) {
  const full = resolve(root, relPath);
  if (!existsSync(full)) {
    errors.push(`Missing required file: ${relPath}`);
    return "";
  }
  return readFileSync(full, "utf8");
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return [
    Number.parseInt(clean.slice(0, 2), 16),
    Number.parseInt(clean.slice(2, 4), 16),
    Number.parseInt(clean.slice(4, 6), 16),
  ];
}

function luminance([r, g, b]) {
  const channels = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(hexA, hexB) {
  const l1 = luminance(hexToRgb(hexA));
  const l2 = luminance(hexToRgb(hexB));
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function extractHexTokens(block) {
  const map = new Map();
  for (const match of block.matchAll(/(--kan-[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    map.set(match[1], match[2].toLowerCase());
  }
  return map;
}

function splitCssValueTokens(value) {
  const tokens = [];
  let current = "";
  let parenDepth = 0;
  let quote = "";

  for (let i = 0; i < value.length; i++) {
    const ch = value[i];
    if (quote) {
      current += ch;
      if (ch === "\\" && i + 1 < value.length) {
        current += value[++i];
      } else if (ch === quote) {
        quote = "";
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === "(") {
      parenDepth++;
      current += ch;
      continue;
    }
    if (ch === ")" && parenDepth > 0) {
      parenDepth--;
      current += ch;
      continue;
    }
    if (parenDepth === 0 && /\s/.test(ch)) {
      if (current) {
        tokens.push(current);
        current = "";
      }
      continue;
    }
    current += ch;
  }
  if (current) tokens.push(current);
  return tokens;
}

function isZeroCssLength(token) {
  return /^(?:0+(?:\.0+)?|\.0+)(?:[a-z%]+)?$/i.test(token);
}

export function hasSuppressedOutline(body) {
  for (const decl of body.split(";")) {
    const colon = decl.indexOf(":");
    if (colon === -1) continue;
    const prop = decl.slice(0, colon).trim().toLowerCase();
    if (prop !== "outline" && prop !== "outline-style" && prop !== "outline-width") continue;
    const rawValue = decl
      .slice(colon + 1)
      .replace(/!\s*important\b/gi, "")
      .trim()
      .toLowerCase();
    if (!rawValue) continue;
    const tokens = splitCssValueTokens(rawValue);
    if (prop === "outline") {
      if (tokens.some((tok) => tok === "none" || isZeroCssLength(tok))) {
        return true;
      }
    } else if (prop === "outline-style") {
      if (tokens.includes("none")) return true;
    } else if (prop === "outline-width") {
      if (tokens.some((tok) => isZeroCssLength(tok))) return true;
    }
  }
  return false;
}

export function runChecks() {
  errors.length = 0;
  // 1. Bundle freshness check
const expectedBundle = buildBundle();
const actualBundle = readText("css/kan-ui.css");
if (actualBundle !== expectedBundle) {
  errors.push("css/kan-ui.css is out of date. Run `npm run build`.");
}

// 2. Collect all CSS files (core + preview)
const cssFiles = [
  "css/tokens.css",
  "css/base.css",
  "css/components.css",
  "css/kan-ui.css",
];
if (existsSync(resolve(root, "preview/preview.css"))) {
  cssFiles.push("preview/preview.css");
}

const definedVars = new Set();
const tokensCss = stripCssComments(readText("css/tokens.css"));
for (const match of tokensCss.matchAll(/(--kan-[a-z0-9-]+)\s*:/g)) {
  definedVars.add(match[1]);
}

// Also allow preview-scoped variables defined in preview/preview.css
if (existsSync(resolve(root, "preview/preview.css"))) {
  const previewCss = stripCssComments(readText("preview/preview.css"));
  for (const match of previewCss.matchAll(/(--[a-z0-9-]+)\s*:/g)) {
    definedVars.add(match[1]);
  }
}

for (const file of cssFiles) {
  const raw = readText(file);
  const css = stripCssComments(raw);

  // Undefined CSS variable check
  for (const match of css.matchAll(/var\(\s*(--[a-z0-9-]+)/g)) {
    const varName = match[1];
    if (!definedVars.has(varName)) {
      errors.push(`${file}: undefined CSS custom property ${varName}`);
    }
  }

  // Zero external URLs, url(), @import, @font-face
  if (/\burl\s*\(/i.test(css)) {
    errors.push(`${file}: forbidden url() reference found (strict CSP requires zero url())`);
  }
  if (/@import\b/i.test(css)) {
    errors.push(`${file}: forbidden @import rule found`);
  }
  if (/@font-face\b/i.test(css)) {
    errors.push(`${file}: forbidden @font-face rule found (zero external fonts required)`);
  }
  if (/https?:\/\//i.test(css)) {
    errors.push(`${file}: forbidden external http(s):// URL found in CSS`);
  }

  // Glossy layer protection & forced-colors focus-visible outline preservation
  for (const blockMatch of css.matchAll(/([^{}]+)\{([^{}]+)\}/g)) {
    const selector = blockMatch[1].trim();
    const body = blockMatch[2];
    if (/background-image\s*:\s*var\(--kan-gloss/.test(body) && /(^|[;\s])background\s*:/.test(body)) {
      errors.push(`${file}: glossy rule (${selector}) uses 'background:' shorthand instead of 'background-color:'`);
    }
    if (/:focus-visible\b/.test(selector) && hasSuppressedOutline(body)) {
      errors.push(
        `${file}: focus-visible rule (${selector}) suppresses outline with 'none'/'0' (breaks forced-colors; use 'outline: 2px solid transparent')`,
      );
    }
  }
}

// 3. Verify dark theme parity between @media (prefers-color-scheme: dark) and [data-theme="dark"]
const lightBlock = tokensCss.match(/:root\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
const darkMediaBlock = tokensCss.match(/:root:not\(\[data-theme="light"\]\)\s*\{([\s\S]*?)\n\s*\}/)?.[1] ?? "";
const darkAttrBlock = tokensCss.match(/:root\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";

if (!lightBlock || !darkMediaBlock || !darkAttrBlock) {
  errors.push("css/tokens.css: missing light, dark media, or [data-theme='dark'] token block");
} else {
  const darkMediaTokens = extractHexTokens(darkMediaBlock);
  const darkAttrTokens = extractHexTokens(darkAttrBlock);
  for (const [k, v] of darkMediaTokens) {
    if (darkAttrTokens.get(k) !== v) {
      errors.push(`css/tokens.css: dark token mismatch for ${k} between media query and [data-theme="dark"]`);
    }
  }
  for (const [k, v] of darkAttrTokens) {
    if (darkMediaTokens.get(k) !== v) {
      errors.push(`css/tokens.css: dark token mismatch for ${k} between [data-theme="dark"] and media query`);
    }
  }

  // 4. WCAG AA contrast verification for Light & Dark
  const lightTokens = extractHexTokens(lightBlock);
  const pairs = [
    ["--kan-ink", "--kan-surface", 4.5],
    ["--kan-ink", "--kan-ground", 4.5],
    ["--kan-lead", "--kan-surface", 4.5],
    ["--kan-muted", "--kan-surface", 4.5],
    ["--kan-accent", "--kan-surface", 4.5],
    ["--kan-on-accent", "--kan-accent-fill", 4.5],
    ["--kan-accent-ink", "--kan-accent-soft", 4.5],
    ["--kan-success-ink", "--kan-success-bg", 4.5],
    ["--kan-alert-warning-ink", "--kan-caution-bg", 4.5],
    ["--kan-danger", "--kan-surface", 4.5],
    ["--kan-danger", "--kan-danger-bg", 4.5],
    ["--kan-on-danger", "--kan-danger-fill", 4.5],
    ["--kan-brand", "--kan-surface", 3.0],
  ];

  for (const [mode, map] of [
    ["light", lightTokens],
    ["dark", darkAttrTokens],
  ]) {
    for (const [fg, bg, minRatio] of pairs) {
      const fgHex = map.get(fg);
      const bgHex = map.get(bg);
      if (!fgHex || !bgHex) {
        errors.push(`css/tokens.css (${mode}): missing hex token for contrast pair ${fg} on ${bg}`);
        continue;
      }
      const ratio = contrastRatio(fgHex, bgHex);
      if (ratio < minRatio) {
        errors.push(
          `css/tokens.css (${mode}): contrast ${fg} (${fgHex}) on ${bg} (${bgHex}) is ${ratio.toFixed(2)}:1 (< ${minRatio}:1)`,
        );
      }
    }
  }
}

// 5. Preview strict CSP & Trusted Types static checks (if preview exists)
if (existsSync(resolve(root, "preview/index.html"))) {
  const html = readText("preview/index.html");
  if (/<style[\s>]/i.test(html)) {
    errors.push("preview/index.html: forbidden inline <style> tag found");
  }
  if (/\sstyle\s*=/i.test(html)) {
    errors.push("preview/index.html: forbidden inline style='' attribute found");
  }
  if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) {
    errors.push("preview/index.html: forbidden inline <script> tag found");
  }
  if (/\son[a-z]+\s*=/i.test(html)) {
    errors.push("preview/index.html: forbidden inline event handler attribute found");
  }
}

if (existsSync(resolve(root, "preview/preview.js"))) {
  const js = readText("preview/preview.js")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/[^\n]*/g, "");
  for (const forbidden of [
    /\.\s*innerHTML\b/,
    /\.\s*outerHTML\b/,
    /\.\s*insertAdjacentHTML\b/,
    /\bdocument\.write\b/,
    /\beval\s*\(/,
    /\bnew\s+Function\b/,
    /[a-zA-Z0-9_$]\.style\.[a-zA-Z]/,
    /setAttribute\(\s*['"]style['"]/,
  ]) {
    if (forbidden.test(js)) {
      errors.push(`preview/preview.js: forbidden Trusted Types / CSP sink matched ${forbidden}`);
    }
  }
}

  if (errors.length > 0) {
    console.error("Design system checks failed:");
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `Design system checks passed (${definedVars.size} tokens verified, bundle fresh, strict CSP & WCAG AA contrast OK).`,
  );
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runChecks();
}
