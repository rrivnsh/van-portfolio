import type { Page } from "@playwright/test";
import { expect, maxScroll, openPage, scrollTo, test } from "./support";

const MOVING =
  ".sheet, .sheet-body, .hero-portrait, .project-text, .project-visual, .tr-screen > img, .job, .reveal-text > span, .footer-portrait, .dock";

const poses = (page: Page) =>
  page.locator(MOVING).evaluateAll((elements) =>
    elements.map((e) => {
      const { x, y, width } = e.getBoundingClientRect();
      const opacity = [getComputedStyle(e).opacity, getComputedStyle(e, "::after").opacity];
      return [...[x, y, width].map(Math.round), ...opacity].join();
    }),
  );

for (const place of [0.02, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 0.92]) {
  test(`motion reverses at ${place * 100}%`, async ({ page }) => {
    await openPage(page);
    const end = await maxScroll(page);
    // lazy images settle first, so only the scroll position changes between readings
    for (let i = 0; i <= 10; i++) await scrollTo(page, (end * i) / 10);

    await scrollTo(page, end * place);
    const before = await poses(page);
    await scrollTo(page, end * (place + 0.05));
    expect(await poses(page)).not.toEqual(before);
    await scrollTo(page, end * place);
    expect(await poses(page)).toEqual(before);
  });
}

test("rewind goes back to the top, and any input stops it", async ({ page }) => {
  await openPage(page);
  const position = () => page.evaluate(() => window.scrollY);
  const rewind = page.locator(".site-footer button");

  await scrollTo(page, await maxScroll(page));
  const start = await position();
  await rewind.click();
  await expect.poll(position).toBeLessThan(start - 200);
  await page.keyboard.press("Shift");
  await page.waitForTimeout(100);
  const stopped = await position();
  await page.waitForTimeout(400);
  expect(await position()).toBe(stopped);
  expect(stopped).toBeGreaterThan(0);

  await scrollTo(page, await maxScroll(page));
  await rewind.click();
  await expect.poll(position, { timeout: 8000 }).toBe(0);
});

test("the footer touches three edges and the dock steps aside", async ({ page }) => {
  await openPage(page);
  await scrollTo(page, await maxScroll(page));
  const edges = await page.locator(".site-footer").evaluate((e) => {
    const r = e.getBoundingClientRect();
    const right = document.documentElement.clientWidth - r.right;
    // abs turns -0 into 0, which toEqual treats as different
    return [r.left, right, innerHeight - r.bottom].map((gap) => Math.abs(Math.round(gap)));
  });
  expect(edges).toEqual([0, 0, 0]);
  await expect(page.locator(".dock")).toHaveCSS("visibility", "hidden");
});

test("reduced motion shows the finished layout", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openPage(page);
  await expect(page.locator(".project-sheet").first()).toHaveCSS("position", "relative");
  await expect(page.locator(".job").first()).toHaveCSS("animation-name", "none");
});
