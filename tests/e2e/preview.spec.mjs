import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

const root = fileURLToPath(new URL("../..", import.meta.url));
const screenshotDir = resolve(root, "preview-screenshots");

const VIEWPORTS = [
  { name: "desktop-1280", width: 1280, height: 900 },
  { name: "mobile-375", width: 375, height: 812 },
];
const LANGS = ["ja", "en"];
const THEMES = ["light", "dark"];

function attachStrictMonitors(page) {
  const consoleErrors = [];
  const pageErrors = [];
  const cspViolations = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });
  page.on("pageerror", (err) => {
    pageErrors.push(String(err));
  });

  page.addInitScript(() => {
    window.__cspViolations = [];
    document.addEventListener("securitypolicyviolation", (event) => {
      window.__cspViolations.push({
        directive: event.violatedDirective,
        blockedURI: event.blockedURI,
        sourceFile: event.sourceFile,
      });
    });
  });

  return {
    async assertClean() {
      const recorded = await page.evaluate(() => window.__cspViolations ?? []);
      cspViolations.push(...recorded);
      expect(consoleErrors, "Console errors must be empty").toEqual([]);
      expect(pageErrors, "Page errors must be empty").toEqual([]);
      expect(cspViolations, "CSP violations must be empty").toEqual([]);
    },
  };
}

test.describe("strict CSP headers & layout matrix (1280px/375px x JA/EN x Light/Dark)", () => {
  for (const viewport of VIEWPORTS) {
    for (const lang of LANGS) {
      for (const theme of THEMES) {
        test(`${viewport.name} / ${lang.toUpperCase()} / ${theme}`, async ({ page }) => {
          const monitor = attachStrictMonitors(page);
          await page.setViewportSize({ width: viewport.width, height: viewport.height });
          await page.emulateMedia({ colorScheme: theme });

          const response = await page.goto(`/?lang=${lang}&theme=${theme}`, {
            waitUntil: "networkidle",
          });
          expect(response, "HTTP response exists").not.toBeNull();
          expect(response.status()).toBe(200);

          const csp = response.headers()["content-security-policy"] ?? "";
          expect(csp).toContain("style-src 'self'");
          expect(csp).toContain("script-src 'self'");
          expect(csp).toContain("require-trusted-types-for 'script'");

          // Verify language and theme applied cleanly
          await expect(page.locator("html")).toHaveAttribute("lang", lang);
          await expect(page.locator("html")).toHaveAttribute("data-theme", theme);

          const expectedHero =
            lang === "ja"
              ? "やわらかな光沢、迷わない構造。"
              : "Soft gloss, unmistakable structure.";
          await expect(page.locator("#hero-title")).toHaveText(expectedHero);

          // Verify Light vs Dark computed surface colors differ as expected
          const bgColor = await page.evaluate(
            () => getComputedStyle(document.body).backgroundColor,
          );
          if (theme === "light") {
            expect(bgColor).toBe("rgb(245, 247, 252)");
          } else {
            expect(bgColor).toBe("rgb(11, 12, 16)");
          }

          // Verify zero horizontal overflow across the entire document
          const overflow = await page.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            bodyScrollWidth: document.body.scrollWidth,
          }));
          expect(
            overflow.scrollWidth,
            `Horizontal overflow detected: scrollWidth=${overflow.scrollWidth}, innerWidth=${overflow.innerWidth}`,
          ).toBeLessThanOrEqual(overflow.innerWidth);
          expect(overflow.bodyScrollWidth).toBeLessThanOrEqual(overflow.innerWidth);

          // Capture representative screenshots when requested
          if (process.env.CAPTURE_SCREENSHOTS === "1") {
            const shouldCapture =
              lang === "ja" ||
              (viewport.name === "desktop-1280" && lang === "en");
            if (shouldCapture) {
              mkdirSync(screenshotDir, { recursive: true });
              await page.screenshot({
                path: resolve(screenshotDir, `${viewport.name}-${lang}-${theme}.png`),
                fullPage: true,
              });
            }
          }

          await monitor.assertClean();
        });
      }
    }
  }
});

test.describe("interactive components under strict CSP & Trusted Types", () => {
  test("language toggle, theme toggle, tabs, modal dialog, copy, progress, and mini-screens", async ({
    page,
  }) => {
    const monitor = attachStrictMonitors(page);
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/?lang=ja&theme=light", { waitUntil: "networkidle" });

    // 1. Language toggle JA -> EN -> JA
    await page.click("#lang-en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("#lang-en")).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#hero-title")).toHaveText("Soft gloss, unmistakable structure.");

    await page.click("#lang-ja");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    await expect(page.locator("#lang-ja")).toHaveAttribute("aria-pressed", "true");

    // 2. Theme toggle Light -> Dark -> Light
    await page.click("#theme-dark");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("#theme-dark")).toHaveAttribute("aria-pressed", "true");
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(
      "rgb(11, 12, 16)",
    );

    await page.click("#theme-light");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    // 3. Tabs switch (click + keyboard)
    await expect(page.locator("#cat-panel-drop")).toBeVisible();
    await expect(page.locator("#cat-panel-note")).toBeHidden();
    await page.click("#cat-tab-note");
    await expect(page.locator("#cat-tab-note")).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#cat-panel-note")).toBeVisible();
    await expect(page.locator("#cat-panel-drop")).toBeHidden();

    await page.locator("#cat-tab-note").press("ArrowLeft");
    await expect(page.locator("#cat-tab-drop")).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#cat-panel-drop")).toBeVisible();

    // 4. Copy action & toast feedback
    await page.click("#copy-url-btn");
    await expect(page.locator("#copy-url-btn")).toHaveAttribute("data-copied", "true");
    await expect(page.locator("#toast")).toBeVisible();

    // 5. Progress bar interactive steps
    await page.click('[data-progress-step="100"]');
    await expect(page.locator("#progress-value-label")).toHaveText("100%");
    await expect(page.locator("#demo-progress")).toHaveAttribute("value", "100");

    // 6. Native confirmation <dialog> open, cancel, reopen, confirm
    const dialog = page.locator("#confirm-dialog");
    await page.click("#open-confirm-dialog");
    await expect(dialog).toBeVisible();
    await page.click("#dialog-cancel");
    await expect(dialog).toBeHidden();

    await page.click("#settings-revoke-btn");
    await expect(dialog).toBeVisible();
    await page.click("#dialog-confirm");
    await expect(dialog).toBeHidden();
    await expect(page.locator("#toast")).toBeVisible();

    // 7. Mini-screen 1: Form submit reveals generated share link
    await expect(page.locator("#mini-send-result")).toBeHidden();
    await page.click("#mini-send-submit");
    await expect(page.locator("#mini-send-result")).toBeVisible();

    // 8. Mini-screen 2: Stream post appends under Trusted Types & filters cleanly
    const initialCount = await page.locator("#stream-list .preview-stream-entry").count();
    await page.fill("#stream-input", "Strict CSP stream verification entry");
    await page.click("#stream-submit");
    await expect(page.locator("#stream-list .preview-stream-entry")).toHaveCount(
      initialCount + 1,
    );
    await expect(page.locator("#stream-list .preview-stream-entry").first()).toContainText(
      "Strict CSP stream verification entry",
    );

    await page.click('[data-stream-filter="ready"]');
    await expect(page.locator('#stream-list [data-entry-state="pending"]')).toBeHidden();

    await monitor.assertClean();
  });

  test("preserves keyboard focus outlines and switch state under forced-colors (high contrast)", async ({
    page,
  }) => {
    const monitor = attachStrictMonitors(page);
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto("/?lang=en&theme=light", { waitUntil: "networkidle" });

    for (const selector of [
      "#demo-title",
      "#demo-select",
      "#demo-switch",
      "#copy-share-url",
      "#stream-input",
    ]) {
      const locator = page.locator(selector);
      await locator.focus();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Shift+Tab");
      const state = await locator.evaluate((el) => {
        const cs = getComputedStyle(el);
        return {
          focusVisible: el.matches(":focus-visible"),
          outlineStyle: cs.outlineStyle,
          outlineWidth: cs.outlineWidth,
        };
      });
      expect(state.focusVisible, `${selector} should match :focus-visible`).toBe(true);
      expect(state.outlineStyle, `${selector} outline must remain visible in forced-colors`).not.toBe("none");
      expect(Number.parseFloat(state.outlineWidth), `${selector} outline width must be >= 2px`).toBeGreaterThanOrEqual(2);
    }

    const demoSwitch = page.locator("#demo-switch");
    const readSwitchColors = () =>
      demoSwitch.evaluate((el) => {
        const track = getComputedStyle(el);
        const thumb = getComputedStyle(el, "::before");
        return {
          checked: el.checked,
          trackBg: track.backgroundColor,
          thumbBg: thumb.backgroundColor,
        };
      });

    const checkedColors = await readSwitchColors();
    expect(checkedColors.checked).toBe(true);
    expect(
      checkedColors.trackBg,
      "Checked switch thumb must contrast with track in forced-colors",
    ).not.toBe(checkedColors.thumbBg);

    await demoSwitch.click();
    await expect
      .poll(async () => {
        const uncheckedColors = await readSwitchColors();
        return (
          uncheckedColors.checked === false &&
          uncheckedColors.trackBg !== checkedColors.trackBg &&
          uncheckedColors.trackBg !== uncheckedColors.thumbBg
        );
      })
      .toBe(true);

    await monitor.assertClean();
  });

  test("keeps kan-dialog header and actions reachable while scrolling overflowing body on short viewports", async ({
    page,
  }) => {
    const monitor = attachStrictMonitors(page);
    await page.setViewportSize({ width: 375, height: 320 });
    await page.goto("/?lang=en&theme=light", { waitUntil: "networkidle" });

    const dialog = page.locator("#confirm-dialog");
    await expect(dialog).toBeHidden();
    expect(await dialog.evaluate((el) => getComputedStyle(el).display)).toBe("none");

    await page.click("#open-confirm-dialog");
    await expect(dialog).toBeVisible();

    await page.evaluate(() => {
      const body = document.querySelector("#confirm-dialog .kan-dialog-body");
      for (let i = 0; i < 12; i++) {
        const p = document.createElement("p");
        p.textContent = `Detail line ${i + 1}: additional verification information for this destructive action.`;
        body.appendChild(p);
      }
    });

    const metrics = await page.evaluate(() => {
      const dlg = document.getElementById("confirm-dialog");
      const head = dlg.querySelector(".kan-dialog-head");
      const body = dlg.querySelector(".kan-dialog-body");
      const confirm = document.getElementById("dialog-confirm");
      const cancel = document.getElementById("dialog-cancel");
      const dr = dlg.getBoundingClientRect();
      const hr = head.getBoundingClientRect();
      const cr = confirm.getBoundingClientRect();
      const xr = cancel.getBoundingClientRect();
      body.scrollTop = 120;
      return {
        viewportH: window.innerHeight,
        dialogTop: dr.top,
        dialogBottom: dr.bottom,
        headTop: hr.top,
        confirmBottom: cr.bottom,
        cancelBottom: xr.bottom,
        bodyOverflowY: getComputedStyle(body).overflowY,
        bodyScrollHeight: body.scrollHeight,
        bodyClientHeight: body.clientHeight,
        bodyScrollTop: body.scrollTop,
      };
    });

    expect(metrics.dialogTop).toBeGreaterThanOrEqual(0);
    expect(metrics.dialogBottom).toBeLessThanOrEqual(metrics.viewportH);
    expect(metrics.headTop).toBeGreaterThanOrEqual(metrics.dialogTop);
    expect(metrics.confirmBottom).toBeLessThanOrEqual(metrics.dialogBottom);
    expect(metrics.cancelBottom).toBeLessThanOrEqual(metrics.dialogBottom);
    expect(metrics.bodyOverflowY).toBe("auto");
    expect(metrics.bodyScrollHeight).toBeGreaterThan(metrics.bodyClientHeight);
    expect(metrics.bodyScrollTop).toBeGreaterThan(0);

    await page.click("#dialog-confirm");
    await expect(dialog).toBeHidden();
    await monitor.assertClean();
  });

  test("keeps footer links at or above the WCAG 2.5.8 24px minimum target size", async ({ page }) => {
    const monitor = attachStrictMonitors(page);
    for (const width of [1280, 375]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/?lang=en&theme=light", { waitUntil: "networkidle" });

      const sizes = await page.evaluate(() =>
        [...document.querySelectorAll(".kan-footer-links a")].map((a) => {
          const r = a.getBoundingClientRect();
          return { text: a.textContent.trim(), width: r.width, height: r.height };
        }),
      );

      expect(sizes.length).toBeGreaterThan(0);
      for (const size of sizes) {
        expect(size.width, `${size.text} width at ${width}px`).toBeGreaterThanOrEqual(24);
        expect(size.height, `${size.text} height at ${width}px`).toBeGreaterThanOrEqual(24);
      }
    }
    await monitor.assertClean();
  });
});
