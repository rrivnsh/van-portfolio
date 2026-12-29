import { expect, openPage, test } from "./support";

const SIZES = [
  [320, 568],
  [360, 640],
  [390, 664],
  [844, 390],
  [820, 1180],
  [1024, 768],
  [1280, 640],
  [1366, 650],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
];

const findProblems = () => {
  const problems: string[] = [];
  const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
  const textBox = (element: Element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getBoundingClientRect();
  };
  const desktop = innerWidth >= 1024;
  const pinned = getComputedStyle(document.querySelector(".project-sheet")!).position === "sticky";
  const dock = box(".dock-body");
  const links = [...document.querySelectorAll(".dock-list a")];
  const labels = links.map(textBox);

  if (document.documentElement.scrollWidth > innerWidth) problems.push("page is too wide");
  if (dock.left < 0 || dock.right > innerWidth) problems.push("dock leaves the screen");
  if (links.some((a) => a.clientHeight < 44)) problems.push("dock link is too small to tap");
  if (labels[labels.length - 1].right > dock.right - 6)
    problems.push("dock label touches the edge");
  if (labels.some((l, i) => i > 0 && l.left - labels[i - 1].right < 6))
    problems.push("dock labels touch each other");

  if (desktop) {
    const portrait = box(".hero-portrait");
    if (textBox(document.querySelector("h1")!).right > portrait.left + portrait.width * 0.08)
      problems.push("headline covers the portrait");
  }
  if (!pinned) return problems;

  const limit = dock.top - 8;
  if (box(".hero-text .btn").bottom > limit) problems.push("dock covers the hero buttons");
  document.querySelectorAll(".project-sheet").forEach((sheet) => {
    // offsets ignore transforms, so this is the resting position
    const top = (e: HTMLElement | null): number =>
      e && e !== sheet ? e.offsetTop + top(e.offsetParent as HTMLElement | null) : 0;
    const name = sheet.querySelector("h3")!.textContent;
    const text = sheet.querySelector<HTMLElement>(".project-text")!;
    const visual = sheet.querySelector<HTMLElement>(".project-visual")!;
    if (top(text) < 16) problems.push(`${name}: text is cut off`);
    if (top(text) + text.offsetHeight > limit) problems.push(`${name}: dock covers the text`);
    if (desktop && top(visual) < 12) problems.push(`${name}: image is cut off`);
    if (!desktop && limit - top(visual) < 70) problems.push(`${name}: image is barely visible`);
  });
  return problems;
};

for (const [width, height] of SIZES) {
  for (const locale of ["id-ID", "en-US"]) {
    test.describe(`${width}x${height} ${locale}`, () => {
      test.use({ viewport: { width, height }, locale });
      test("nothing overlaps or gets cut off", async ({ page }) => {
        await openPage(page);
        expect(await page.evaluate(findProblems)).toEqual([]);
      });
    });
  }
}
