import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseURL = process.env.SAFESIGNAL_TEST_URL ?? "http://localhost:3006";
const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, permissions: [] });
try {
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(baseURL, { waitUntil: "domcontentloaded" });
  const menu = page.getByRole("button", { name: "Open navigation" });
  await menu.click();
  const close = page.getByRole("button", { name: "Close navigation" });
  await close.waitFor();
  await page.keyboard.press("Shift+Tab");
  assert.equal(await close.evaluate(element => document.activeElement === element), true, "close control must be reachable from first link");
  await page.keyboard.press("Escape");
  await menu.waitFor();
  assert.equal(await menu.getAttribute("aria-expanded"), "false");
  await menu.click();
  await close.waitFor();
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.waitForFunction(() => document.body.style.overflow !== "hidden");
  await page.setViewportSize({ width: 390, height: 844 });
  await menu.waitFor();
  assert.equal(await menu.getAttribute("aria-expanded"), "false", "menu should not reopen after desktop resize");
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const response = await page.goto(new URL("/missing-recovery-test", baseURL).href, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 404);
    await page.getByRole("heading", { name: "The link is unavailable" }).waitFor();
    assert.equal(await page.getByRole("link", { name: "Review local check-in" }).isVisible(), true);
    assert.equal(await page.getByText("SafeSignal is a local preview, not a monitored safety service.").isVisible(), true);
    const bounds = await page.locator("main").evaluate(element => ({ width: element.scrollWidth, client: element.clientWidth }));
    assert.ok(bounds.width <= bounds.client + 1, `Recovery overflow at ${width}px`);
  }
  assert.deepEqual(errors, [], "Unexpected page errors");
  console.log("SafeSignal recovery and navigation checks passed across five widths.");
} finally {
  await context.close();
  await browser.close();
}
