/**
 * Static checks on every stylesheet: the responsive rules from SITE.md.
 * No browser needed; these catch a stray px size or an off-list breakpoint
 * before it reaches a screen.
 */
import { test, expect } from "@playwright/test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { BREAKPOINTS } from "./screens.mjs";

const ROOT = join(__dirname, "..");

function cssFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return cssFiles(path);
    return name.endsWith(".css") ? [path] : [];
  });
}

const files = [...cssFiles(join(ROOT, "app")), ...cssFiles(join(ROOT, "components"))];

/** Strip comments so rules quoted in comments don't count. */
const read = (file: string) => readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

test("there are stylesheets to check", () => {
  expect(files.length).toBeGreaterThan(5);
});

for (const file of files) {
  const name = relative(ROOT, file).replace(/\\/g, "/");

  test.describe(name, () => {
    const css = read(file);

    test("media queries only use the agreed breakpoints", () => {
      const allowed = new Set([...BREAKPOINTS.map((b) => `width < ${b}px`), "width >= 1024px", "width > 1920px"]);
      const bad: string[] = [];
      for (const [, query] of css.matchAll(/@media([^{]+)\{/g)) {
        for (const [, feature] of query.matchAll(/\(([^()]*(?:width|height)[^()]*)\)/g)) {
          const f = feature.trim();
          if (f.includes("width") && !allowed.has(f)) bad.push(f);
          if (/max-width|min-width/.test(f)) bad.push(`${f} (write it as width < N)`);
        }
      }
      expect(bad, "Use (width < N) with N from 1600/1440/1200/1024/768/420/390/320").toEqual([]);
    });

    test("sizes are in rem so the page scales above 1920 (px only for hairlines)", () => {
      const bad: string[] = [];
      const body = css.replace(/@media[^{]+\{/g, "");
      for (const [match, value] of body.matchAll(/(-?\d*\.?\d+)px/g)) {
        if (Math.abs(parseFloat(value)) > 3) bad.push(match);
      }
      expect(bad, "Write sizes in rem (16px = 1rem); px is only for 1–3px borders and outlines").toEqual([]);
    });

    test("no clamp() or viewport-width sizing", () => {
      expect(css).not.toMatch(/clamp\(/);
      // vw is allowed only in the root scaling rule in globals.css.
      const vw = [...css.matchAll(/[\d.]+vw/g)].map((m) => m[0]);
      expect(vw.filter((v) => !(name === "app/globals.css" && v === "0.83334vw"))).toEqual([]);
    });
  });
}
