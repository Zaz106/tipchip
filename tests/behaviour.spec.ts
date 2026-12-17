/** Interaction checks: the tip card never moves the page, the header hides and returns, the mobile menu. */
import { test, expect, type Page } from "@playwright/test";

async function layout(page: Page) {
  return page.evaluate(() => {
    const card = document.querySelector("#try")!.getBoundingClientRect();
    const hero = document.querySelector("#top")!.getBoundingClientRect();
    const next = document.querySelector("main > section:nth-of-type(2)")!.getBoundingClientRect();
    return { cardH: card.height, cardTop: card.top + scrollY, heroH: hero.height, nextTop: next.top + scrollY };
  });
}

for (const viewport of [
  { width: 1920, height: 950 },
  { width: 1024, height: 768 },
  { width: 390, height: 844 },
  { width: 320, height: 568 },
]) {
  test(`tip card keeps its size through every state at ${viewport.width}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const card = page.locator("#try");
    const before = await layout(page);

    const expectSame = async (step: string) => {
      const now = await layout(page);
      for (const key of Object.keys(before) as (keyof typeof before)[]) {
        expect(Math.abs(now[key] - before[key]), `${step}: ${key} moved`).toBeLessThan(0.5);
      }
    };

    await card.getByRole("radio", { name: "Other" }).click();
    await expectSame("Other");
    const input = card.getByLabel("Your amount");
    await input.fill("9999");
    await expectSame("typed 9999");
    await card.getByRole("button", { name: /Confirm tip/ }).click();
    await expect(card.getByRole("status")).toBeVisible();
    await expectSame("thank you");
    await card.getByRole("button", { name: "Try again" }).click();
    await card.getByRole("radio", { name: "R10" }).click();
    await expectSame("back to R10");
  });
}

test("header slides away on scroll down and comes back on scroll up", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 950 });
  await page.goto("/");
  const header = page.locator("header");
  await page.mouse.move(900, 500);
  await page.mouse.wheel(0, 1200);
  await expect.poll(async () => (await header.boundingBox())!.y + (await header.boundingBox())!.height).toBeLessThanOrEqual(1);
  await page.mouse.wheel(0, -300);
  await expect.poll(async () => (await header.boundingBox())!.y).toBeGreaterThanOrEqual(-0.5);
});

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens full height with the links and Contact us, and closes on Escape", async ({ page }) => {
    await page.goto("/");
    const burger = page.getByRole("button", { name: "Open menu" });
    await burger.click();

    const menu = page.locator("#site-menu");
    await expect(menu).toBeVisible();
    const box = (await menu.boundingBox())!;
    expect(box.y).toBe(0);
    expect(box.height).toBeCloseTo(844, 0);
    for (const name of ["How it works", "For guards", "For partners", "The pilot", "Contact us"]) {
      await expect(menu.getByRole("link", { name: new RegExp(name) })).toBeVisible();
    }
    await expect(page.locator("html")).toHaveClass(/is-locked/);

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
    await expect(page.locator("html")).not.toHaveClass(/is-locked/);
  });

  test("tapping the empty space closes the menu; no email address in it", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.locator("#site-menu");
    await expect(menu).toBeVisible();
    await expect(menu.getByText("@")).toHaveCount(0);
    await page.mouse.click(195, 560); // between the links and Contact us
    await expect(menu).toBeHidden();
  });

  test("no floating stickers on phones", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#try [class*=sticker]").first()).toBeHidden();
  });

  test("following a menu link closes the menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("#site-menu").getByRole("link", { name: /For guards/ }).click();
    await expect(page.locator("#site-menu")).toBeHidden();
    await expect(page).toHaveURL(/#guards$/);
  });
});

test("a refresh always starts at the top, even after scrolling or following a nav link", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 950 });
  await page.goto("/");
  await page.reload();
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => scrollY)).toBe(0);

  await page.goto("/#guards");
  await page.reload();
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test("tip card: Confirm tip shows no amount, and Other doesn't grab focus", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 950 });
  await page.goto("/");
  const card = page.locator("#try");
  await expect(card.getByRole("button", { name: "Confirm tip", exact: true })).toBeVisible();
  await card.getByRole("radio", { name: "Other" }).click();
  await expect(card.getByLabel("Your amount")).not.toBeFocused();
});

test("white buttons hover purple with white text and no visible outline", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 950 });
  await page.goto("/");
  const button = page.locator("#top .btnSecondary").first();
  await button.hover();
  await expect(button).toHaveCSS("background-color", "rgb(102, 49, 215)");
  await expect(button).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(button).toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
});

test("every icon is a Lucide icon (only the logo and the brand mark are custom)", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const custom = await page.evaluate(() =>
    Array.from(document.querySelectorAll("svg"))
      .filter((svg) => !svg.closest("svg:not(:scope)") && !svg.classList.contains("lucide") && !svg.dataset.brand)
      .filter((svg) => !svg.closest("nextjs-portal"))
      .map((svg) => svg.outerHTML.slice(0, 80)),
  );
  expect(custom).toEqual([]);
});
