import { expect, test as base, type Page } from "@playwright/test";

/** opens pages without analytics and fails on any script or security policy error */
export const test = base.extend({
  page: async ({ page }, run) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.route(/googletagmanager|google-analytics/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "" }),
    );
    await run(page);
    expect(errors).toEqual([]);
  },
});

export { expect };

export const openPage = async (page: Page, path = "/") => {
  await page.goto(path);
  await expect(page.locator("#contact")).toBeAttached();
  await page.evaluate(() => document.fonts.ready);
};

export const scrollTo = async (page: Page, y: number) => {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  // longer than the dock transitions
  await page.waitForTimeout(450);
};

export const maxScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollHeight - innerHeight);

export const expectAtTop = (page: Page, selector: string) =>
  expect
    .poll(() =>
      page.locator(selector).evaluate((e) => Math.abs(Math.round(e.getBoundingClientRect().top))),
    )
    .toBeLessThan(4);
