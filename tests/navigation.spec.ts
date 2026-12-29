import { expect, expectAtTop, openPage, test } from "./support";

const language = "html[lang]";

test("the dock opens each section and marks it", async ({ page }) => {
  await openPage(page);
  for (const id of ["work", "contact", "journey", "foundations", "capabilities"]) {
    const link = page.locator(`.dock a[href="#${id}"]`);
    await link.click();
    await expectAtTop(page, `#${id}`);
    await expect(link).toHaveAttribute("aria-current", "location");
  }
  await page.locator('.dock a[href="#hero"]').click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

for (const id of ["work", "journey", "contact"]) {
  test(`a link to #${id} lands on the section`, async ({ page }) => {
    await openPage(page, `/#${id}`);
    await expectAtTop(page, `#${id}`);
  });
}

test("the language follows the browser, can be switched, and is remembered", async ({ page }) => {
  await openPage(page);
  await expect(page.locator(language)).toHaveAttribute("lang", "id");
  await page.locator(".dock button").click();
  await expect(page.locator(language)).toHaveAttribute("lang", "en");
  await page.reload();
  await expect(page.locator(language)).toHaveAttribute("lang", "en");
});

test("the phone layout has its own language switch and way back up", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 664 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await openPage(page);
  await page.locator("#hero button").tap();
  await expect(page.locator(language)).toHaveAttribute("lang", "en");
  await page.locator('.dock a[href="#contact"]').tap();
  await expectAtTop(page, "#contact");
  await page.locator('.dock a[href="#hero"]').tap();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await context.close();
});

for (const key of ["Tab", "Shift+Tab"]) {
  test(`focus stays visible with ${key}`, async ({ page }) => {
    await openPage(page, key === "Tab" ? "/" : "/#journey");
    if (key !== "Tab") await page.locator(".job summary").first().focus();

    const hidden: string[] = [];
    let checked = 0;
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press(key);
      await page.waitForTimeout(800);
      const result = await page.evaluate(() => {
        const e = document.activeElement!;
        if (e === document.body || e.matches('[href="#main-content"]')) return null;
        const r = e.getBoundingClientRect();
        const hit = document.elementFromPoint(r.x + r.width / 2, r.y + Math.min(r.height / 2, 20));
        const visible = !!hit && (e.contains(hit) || hit.contains(e));
        return { visible, text: e.textContent };
      });
      if (!result) continue;
      checked++;
      if (!result.visible) hidden.push(result.text);
    }
    expect(hidden).toEqual([]);
    expect(checked).toBeGreaterThan(8);
  });
}
