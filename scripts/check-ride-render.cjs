// Optional Playwright browser regression. Start bun run ride:dev first.
// Use a fresh context and block game writes so this check never records a score.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

async function check() {
  const browser = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader"] });
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 880 }, deviceScaleFactor: 2 });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("**/api/ride/**", (route) =>
      route.request().method() === "GET"
        ? route.continue()
        : route.fulfill({ status: 503, json: { error: "Test session" } }),
    );
    await page.goto("http://127.0.0.1:" + (process.env.RIDE_PORT || 18786) + "/posts/draw-your-ride/play/");
    const original = await page.waitForSelector(".islandScene");
    assert(await original.evaluate((c) => !!c.getContext("webgl2")));
    await page.click("#islandStart");
    await page.waitForSelector("#loading", { state: "hidden" });
    assert(await original.evaluate((c) => c === document.querySelector("#scene")));
    await page.click('[data-a="stop"]');
    assert(await original.evaluate((c) => c === document.querySelector("#studio .islandScene")));
    await page.click("#islandSketch");
    const r = await page.locator("#sketch").boundingBox();
    await page.mouse.move(r.x + 20, r.y + r.height * 0.82);
    await page.mouse.down();
    for (let n = 1; n <= 30; n++) {
      await page.mouse.move(
        r.x + 20 + ((r.width - 40) * n) / 30,
        r.y + r.height * (0.54 + 0.35 * Math.cos((n * Math.PI) / 9)),
      );
    }
    await page.mouse.up();
    assert.equal(await page.innerText("#islandMore"), "精调轨道");
    assert(
      await original.evaluate(
        (c) => c === document.querySelector("#studio .islandScene") && !c.getContext("webgl2").isContextLost(),
      ),
    );
    await page.click("#restart");
    await page.click(".openPark");
    await page.waitForFunction(() => document.querySelector("#network")?.textContent === "刷新地图");
    const selector = '.mapCard .art[data-art="island"]';
    await page.locator(selector).locator("..").scrollIntoViewIfNeeded();
    await page.waitForFunction((sel) => !!document.querySelector(sel)?.dataset.coverKey, selector);
    const cover = await page.locator(selector).elementHandle();
    await page.click('[data-a="sort"][data-val="latest"]');
    await page.locator(selector).locator("..").scrollIntoViewIfNeeded();
    await page.waitForFunction((c) => c.isConnected, cover);
    assert(await cover.evaluate((c, sel) => c === document.querySelector(sel), selector));
    assert.deepEqual(errors, []);
    console.log("PASS reuse WebGL across rides and edits, reuse the map cover after sorting");
  } finally {
    await browser.close();
  }
}
check().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
