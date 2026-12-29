import { expect, openPage, test } from "./support";

const HEADLINES = {
  "id-ID": "Halo, saya Rivan",
  "en-US": "Hi, I'm Rivan",
  "fr-FR": "Hi, I'm Rivan",
};

for (const [locale, headline] of Object.entries(HEADLINES)) {
  test.describe(locale, () => {
    test.use({ locale });

    test("the first screen shows before the scripts, and react continues from it", async ({
      page,
    }) => {
      let release = () => {};
      const held = new Promise<void>((done) => (release = done));
      await page.route("**/assets/*.js", async (route) => {
        await held;
        await route.continue();
      });
      await page.goto("/", { waitUntil: "commit" });
      const paints = () =>
        page.evaluate(() => performance.getEntriesByName("first-contentful-paint").length);
      await expect.poll(paints).toBe(1);

      const title = page.getByRole("heading", { level: 1 });
      await expect(title).toHaveText(headline);
      await expect(page.getByRole("banner")).toHaveCount(1);
      const before = await title.elementHandle();

      release();
      await expect(page.locator("#contact")).toBeAttached();
      await expect(page.locator("h1")).toHaveCount(1);
      expect(await page.locator("h1").evaluate((now, old) => now === old, before)).toBe(true);
    });
  });
}

test("a saved language wins over the browser", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("lang", "en"));
  await openPage(page);
  await expect(page.locator("h1")).toHaveText(HEADLINES["en-US"]);
});

test.describe("without javascript", () => {
  test.use({ javaScriptEnabled: false });

  test("the introduction, projects, and contact are still there", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1:visible")).toHaveText(HEADLINES["en-US"]);
    await expect(page.getByRole("link", { name: "TR Moments" })).toBeVisible();
    await expect(page.getByRole("link", { name: "muhamadrivansahronie@gmail.com" })).toBeVisible();
  });
});
