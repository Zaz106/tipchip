/**
 * Design consistency at every supported screen size (tests/screens.mjs).
 * These encode the rules in SITE.md: the 1600px content width at 1920, scaling
 * above 1920, header layout, fonts, one heading size, no overflow.
 */
import { test, expect, type Page } from "@playwright/test";
import { SCREENS } from "./screens.mjs";

const DESIGN_WIDTH = 1920;

/** How much bigger than the 1920 design the page should render. */
const scaleFor = (width: number) => (width > DESIGN_WIDTH ? width / DESIGN_WIDTH : 1);

/** Header height in design px for the tier a width falls in. */
const headerFor = (width: number) => (width < 420 ? 72 : width < 1024 ? 80 : 88);
const gutterFor = (width: number) => (width < 390 ? 16 : width < 420 ? 20 : width < 1024 ? 32 : 64);

async function open(page: Page) {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  // Scroll-reveal content starts hidden; show it so measurements are of the real layout.
  await page.evaluate(() => {
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => (el.dataset.visible = "true"));
  });
}

for (const screen of SCREENS) {
  test.describe(`${screen.name} (${screen.width}×${screen.height})`, () => {
    test.use({ viewport: { width: screen.width, height: screen.height } });
    const scale = scaleFor(screen.width);
    const near = (actual: number, expected: number, tolerance = 1) =>
      expect(Math.abs(actual - expected), `${actual} ≈ ${expected}`).toBeLessThanOrEqual(tolerance * Math.max(1, scale));

    test("page scale: 16px root at or below 1920, growing with the window above", async ({ page }) => {
      await open(page);
      const root = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
      expect(root).toBeCloseTo(16 * scale, 0);
    });

    test("no sideways scrolling", async ({ page }) => {
      await open(page);
      const overflow = await page.evaluate(() => {
        const w = document.documentElement.clientWidth;
        const culprits: string[] = [];
        document.querySelectorAll<HTMLElement>("body *").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (!r.width || getComputedStyle(el).visibility === "hidden") return;
          if (el.closest("[aria-hidden='true']") && el.closest("[class*='smoke'], [class*='Smoke']")) return;
          if (r.right > w + 1 || r.left < -1) {
            for (let p = el.parentElement; p; p = p.parentElement) {
              const o = getComputedStyle(p).overflowX;
              if (o !== "visible") return;
            }
            culprits.push(`${el.tagName.toLowerCase()}.${el.className} (${Math.round(r.left)}→${Math.round(r.right)})`);
          }
        });
        return { scrollWidth: document.documentElement.scrollWidth, w, culprits: culprits.slice(0, 5) };
      });
      expect(overflow.culprits).toEqual([]);
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.w);
    });

    test("content is 1600px wide at the design width, scaled above it, gutters below", async ({ page }) => {
      await open(page);
      const width = await page.evaluate(() => {
        const c = document.querySelector<HTMLElement>("#top .container")!;
        const s = getComputedStyle(c);
        return c.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
      });
      near(width, Math.min(1600 * scale, screen.width - 2 * gutterFor(screen.width) * scale), 1);
    });

    test("header: logo against the left edge, controls against the right, tier height", async ({ page }) => {
      await open(page);
      const h = await page.evaluate(() => {
        const header = document.querySelector("header")!.getBoundingClientRect();
        const logo = document.querySelector("header nav > a")!.getBoundingClientRect();
        const controls = Array.from(document.querySelectorAll<HTMLElement>("header nav > *")).filter(
          (el) => getComputedStyle(el).display !== "none",
        );
        const last = controls[controls.length - 1].getBoundingClientRect();
        return { height: header.height, logoLeft: logo.left, lastRight: last.right, bg: getComputedStyle(document.querySelector("header")!).backgroundColor };
      });
      near(h.height, headerFor(screen.width) * scale, 1.5);
      near(h.logoLeft, gutterFor(screen.width) * scale, 1);
      near(screen.width - h.lastRight, gutterFor(screen.width) * scale, 1);
      expect(h.bg, "header is solid").toBe("rgb(255, 255, 255)");
    });

    test("desktop shows the links and Contact us; below 1024 the burger replaces them", async ({ page }) => {
      await open(page);
      const burger = page.getByRole("button", { name: "Open menu" });
      const cta = page.locator("header nav").getByRole("link", { name: "Contact us" });
      const links = page.locator("header nav ul");
      if (screen.width < 1024) {
        await expect(burger).toBeVisible();
        await expect(cta).toBeHidden();
        await expect(links).toBeHidden();
      } else {
        await expect(burger).toBeHidden();
        await expect(cta).toBeVisible();
        await expect(links).toBeVisible();
      }
    });

    test("fonts: Manrope at -0.02em for paragraphs and links, Plus Jakarta Sans for headings", async ({ page }) => {
      await open(page);
      const fonts = await page.evaluate(() => {
        const pick = (sel: string) =>
          Array.from(document.querySelectorAll<HTMLElement>(sel))
            // Display numerals and statements (the R20 amount, the thank-you line) are 24px+ and use the heading face.
            .filter((el) => parseFloat(getComputedStyle(el).fontSize) < 24 * (innerWidth > 1920 ? innerWidth / 1920 : 1))
            .map((el) => {
            const s = getComputedStyle(el);
            return {
              sel,
              family: s.fontFamily,
              tracking: parseFloat(s.letterSpacing) / parseFloat(s.fontSize),
            };
          });
        return { text: [...pick("main p"), ...pick("main a"), ...pick("header ul a")], heads: pick("h1, h2, h3") };
      });
      for (const t of fonts.text) {
        expect(t.family, t.sel).toMatch(/manrope/i);
        expect(t.tracking, `${t.sel} letter-spacing`).toBeCloseTo(-0.02, 3);
      }
      for (const h of fonts.heads) expect(h.family, h.sel).toMatch(/jakarta/i);
    });

    test("one size for every section heading", async ({ page }) => {
      await open(page);
      const heads = await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLElement>("main h2")).map((el) => ({
          id: el.id,
          role: el.classList.contains("displayTitle"),
          size: getComputedStyle(el).fontSize,
        })),
      );
      // Two deliberate exceptions (SITE.md): the pilot dates and the "Say hello" statement.
      const statements = new Set(["pilot-title", "hello-title"]);
      const sections = heads.filter((h) => !statements.has(h.id));
      expect(sections.every((h) => h.role), "every h2 uses .displayTitle").toBe(true);
      expect(new Set(sections.map((h) => h.size)).size).toBe(1);
    });

    test("no text under 12px", async ({ page }) => {
      await open(page);
      const small = await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLElement>("body *"))
          .filter((el) => Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent!.trim()))
          .filter((el) => el.getClientRects().length && !el.closest(".visuallyHidden"))
          .map((el) => ({ text: el.textContent!.trim().slice(0, 30), size: parseFloat(getComputedStyle(el).fontSize) }))
          .filter((t) => t.size < 12),
      );
      expect(small).toEqual([]);
    });

    test("hero: title on one line per row, inside its column, on the first screen", async ({ page }) => {
      await open(page);
      const hero = await page.evaluate(() => {
        const h1 = document.querySelector("h1")!;
        const col = h1.parentElement!.getBoundingClientRect();
        const lineHeight = parseFloat(getComputedStyle(h1).lineHeight);
        const lines = Array.from(h1.children).map((line) => {
          const box = line.getBoundingClientRect();
          // A line that wrapped is (at least) two line-heights tall.
          return { rows: Math.round(box.height / lineHeight), right: box.right };
        });
        return { lines, colRight: col.right, bottom: h1.getBoundingClientRect().bottom };
      });
      for (const line of hero.lines) {
        expect(line.rows, "a title line wrapped").toBe(1);
        expect(line.right).toBeLessThanOrEqual(hero.colRight + 2);
      }
      expect(hero.bottom).toBeLessThanOrEqual(screen.height);
    });

    if (screen.width >= 1024) {
      test("hero: title left, tip card right, both centred in the first screen", async ({ page }) => {
        await open(page);
        const r = await page.evaluate(() => {
          const rect = (sel: string) => document.querySelector(sel)!.getBoundingClientRect();
          const header = rect("header");
          return { copy: rect("h1"), card: rect("#try"), headerBottom: header.bottom };
        });
        expect(r.copy.right).toBeLessThan(r.card.left);
        expect(r.card.top).toBeGreaterThanOrEqual(r.headerBottom);
        expect(r.card.bottom, "card fits on the first screen").toBeLessThanOrEqual(screen.height);
      });
    }

    if (screen.width <= 420) {
      test("tap targets are at least 40px", async ({ page }) => {
        await open(page);
        const small = await page.evaluate(() =>
          Array.from(document.querySelectorAll<HTMLElement>("a, button"))
            .filter((el) => el.getClientRects().length && getComputedStyle(el).display !== "inline")
            .filter((el) => !el.closest("[inert]"))
            .map((el) => ({ text: el.textContent!.trim().slice(0, 20), ...el.getBoundingClientRect().toJSON() }))
            .filter((r) => r.height < 40 && r.width < 40),
        );
        expect(small).toEqual([]);
      });
    }
  });
}
