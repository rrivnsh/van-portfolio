import { expect, expectAtTop, maxScroll, openPage, scrollTo, test } from "./support";

test("the page works in every engine", async ({ page }) => {
  await openPage(page);
  const end = await maxScroll(page);
  for (let i = 0; i <= 12; i++) await scrollTo(page, (end * i) / 12);

  const broken = await page.evaluate(() =>
    [...document.images]
      .filter((i) => i.checkVisibility() && i.complete && !i.naturalWidth)
      .map((i) => i.src),
  );
  expect(broken).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );

  await scrollTo(page, 0);
  await page.locator('.dock a[href="#contact"]').click();
  await expectAtTop(page, "#contact");
});

test("the security policy is sent and has no unsafe sources", async ({ page }) => {
  const response = await page.goto("/");
  const policy = response!.headers()["content-security-policy"];
  expect(policy).toContain("default-src 'none'");
  expect(policy).not.toContain("unsafe");
});
