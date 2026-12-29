import { expect, expectAtTop, openPage, test } from "./support";

test("the contact form prepares the email and copies the address", async ({ page, context }) => {
  await openPage(page);
  const intents = page.locator("#contact [role=group] button");
  const mail = async () =>
    decodeURIComponent((await page.locator("#contact a.btn").getAttribute("href"))!);

  const first = await mail();
  expect(first).toMatch(/^mailto:[^?]+@[^?]+\?subject=/);
  await intents.nth(1).click();
  expect(await mail()).not.toBe(first);
  await page.locator("#message").fill("Uji & coba?");
  expect(await mail()).toMatch(/body=Uji & coba\?$/);
  await intents.nth(2).click();
  expect(await mail()).not.toContain("Uji");

  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const copy = page.locator("#contact button.btn-secondary");
  await copy.click();
  await expect(copy).toContainText("tersalin");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("@");
});

test("every skill shows where it was used", async ({ page }) => {
  await openPage(page);
  const skills = page.locator("#capabilities .skill-word");
  const count = await skills.count();
  expect(count).toBeGreaterThan(20);
  for (let i = 0; i < count; i++) {
    await skills.nth(i).evaluate((e: HTMLElement) => e.click());
    await expect(page.locator("#capabilities [aria-live]:visible a").first()).toBeAttached();
  }
});

test("one job is open at a time", async ({ page }) => {
  await openPage(page, "/#journey");
  for (const i of [3, 5, 0]) {
    await page.locator(".job summary").nth(i).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".job").nth(i)).toHaveAttribute("open");
    await expect(page.locator(".job[open]")).toHaveCount(1);
  }
});

test("the hero buttons lead to the projects and a real cv", async ({ page, request }) => {
  await openPage(page);
  await page.locator('#hero a[href="#work"]').click();
  await expectAtTop(page, "#work");
  for (const lang of ["id", "en"]) {
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    const cv = await request.get((await page.locator("#hero a[download]").getAttribute("href"))!);
    expect((await cv.body()).subarray(0, 4).toString()).toBe("%PDF");
    await page.locator(".dock button").click();
  }
});

test("no translation key is shown as text", async ({ page }) => {
  await openPage(page);
  for (let i = 0; i < 2; i++) {
    const text = await page.evaluate(() => {
      const labels = [...document.querySelectorAll("[aria-label], [alt]")].map(
        (e) => `${e.getAttribute("aria-label")} ${e.getAttribute("alt")}`,
      );
      return [document.body.textContent, ...labels].join(" ");
    });
    expect(text).not.toMatch(
      /\b(hero|data|projects|journey|education|contact|skills_section|skills|nav|footer)\.[a-z_]+[a-z]/,
    );
    await page.locator(".dock button").click();
  }
});

test("search engines get one heading, a short description, and valid data", async ({ page }) => {
  await openPage(page);
  await expect(page.locator("h1")).toHaveCount(1);
  const description = await page.locator('meta[name="description"]').getAttribute("content");
  expect(description!.length).toBeLessThanOrEqual(160);
  const data = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(data!)["@graph"]).toHaveLength(3);
});
