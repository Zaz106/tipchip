#!/usr/bin/env node
/*
 * shoot.mjs: screenshot the site at every screen class we support, for review.
 * Dev-only. Uses the installed Chrome (channel "chrome"), so no browser download.
 *
 *   npm run shoot                       every size, full page
 *   npm run shoot -- --first            first screen only (what people see on load)
 *   npm run shoot -- --sizes 1920x950,390x844
 *   npm run shoot -- --url http://localhost:3000
 *
 * Writes .shots/<w>x<h>.png. Sizes are browser windows in CSS px (see SITE.md).
 */
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";
import { SCREENS } from "../tests/screens.mjs";

const args = process.argv.slice(2);
const arg = (name) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1] ?? true;
};

const url = arg("url") || process.env.BASE_URL || "http://localhost:3000";
const firstOnly = args.includes("--first");
const sizes = arg("sizes")
  ? String(arg("sizes"))
      .split(",")
      .map((s) => {
        const [width, height] = s.split("x").map(Number);
        return { name: s, width, height };
      })
  : SCREENS;
const out = arg("out") || ".shots";
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome" });
for (const s of sizes) {
  const page = await browser.newPage({ viewport: { width: s.width, height: s.height }, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    // Reveal-on-scroll content and lazy images only appear near the viewport.
    document.querySelectorAll("[data-reveal]").forEach((el) => (el.dataset.visible = "true"));
    document.querySelectorAll("img[loading=lazy]").forEach((img) => (img.loading = "eager"));
    await document.fonts.ready;
  });
  await page.waitForTimeout(400);
  const file = `${out}/${s.width}x${s.height}.png`;
  await page.screenshot({ path: file, fullPage: !firstOnly });
  console.log(file);
  await page.close();
}
await browser.close();
