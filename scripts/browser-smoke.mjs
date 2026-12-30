// Run with: ego-browser nodejs < scripts/browser-smoke.mjs
// Prerequisite: bun run build && bun run preview -- --host 127.0.0.1 --port 4326
const base = "http://127.0.0.1:4326";
const assert = (ok, message) => {
  if (!ok) throw new Error(message);
};

const task = await createTaskSpace("kabiro-org-smoke");
const page = await task.newPage();

try {
  // 1. Desktop journey on EN & DE
  for (const locale of ["/", "/de/"]) {
    await page.goto(`${base}${locale}`);
    await page.cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 960, deviceScaleFactor: 1, mobile: false });
    await page.waitForSelector("[data-story]");

    // Scene tabs 0..3 + inert check on hidden right panes
    await page.click('[data-scene-btn="1"]', { label: "Open Spec scene" });
    assert(
      await page.evaluate(() => document.querySelector('[data-right-pane="3"]')?.inert === true),
      `Hidden Evidence pane must be inert on ${locale}`,
    );

    await page.click('[data-scene-btn="2"]', { label: "Open Native ADE scene" });
    assert(
      await page.evaluate(() => !document.querySelector('[data-right-pane="2"]')?.inert),
      `Active ADE pane must not be inert on ${locale}`,
    );

    await page.click('[data-scene-btn="3"]', { label: "Open Evidence Deck scene" });
    assert(
      await page.evaluate(() => !document.querySelector("[data-desktop-publish]")?.hidden),
      `Publish button must wait for human click on ${locale}`,
    );
    await page.click("[data-desktop-publish]", { label: "Click Publish button" });
    assert(
      await page.evaluate(() => !document.querySelector("[data-desktop-published]")?.hidden),
      `Published badge must appear after clicking Publish on ${locale}`,
    );

    // Wallpaper switcher updates desktop accent key
    await page.click('[data-wp-key="grand-canal-venice"]', { label: "Switch wallpaper to Venice" });
    assert(
      await page.evaluate(() => document.querySelector("[data-story]")?.dataset.desktopBg === "grand-canal-venice"),
      `Wallpaper key must update on ${locale}`,
    );

    // Governance Bento tabs
    await page.click('[data-gov-tab="1"]', { label: "Open DORA tab" });
    assert(
      await page.evaluate(() => !document.querySelector('[data-gov-panel="1"]')?.hidden),
      `DORA governance panel must open on ${locale}`,
    );

    // Remote Dev MCP <-> SSH switcher
    await page.click('[data-remote-tab="ssh"]', { label: "Switch Remote Dev to SSH" });
    assert(
      await page.evaluate(() => document.querySelector("[data-remote-cmd]")?.textContent?.includes("ssh -p 2222")),
      `SSH command must render on ${locale}`,
    );
  }

  // 2. Trust Center filter & Docs overview
  await page.goto(`${base}/trust/`);
  await page.click('[data-trust-filter="ai"]', { label: "Filter AI & DORA controls" });
  assert(
    await page.evaluate(() => document.querySelectorAll('[data-trust-row="isolation"]:not([hidden])').length === 0),
    "Trust Center category filter must hide non-matching rows",
  );

  await page.goto(`${base}/docs/`);
  await page.waitForSelector(".docs-prose");

  // 3. Mobile 390px readability + zero horizontal overflow
  for (const route of ["/", "/de/", "/trust/", "/docs/"]) {
    await page.goto(`${base}${route}`);
    await page.cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    const metrics = await page.evaluate(() => ({
      w: window.innerWidth,
      sw: document.documentElement.scrollWidth,
    }));
    assert(metrics.sw <= metrics.w, `Horizontal overflow at 390px on ${route}: ${metrics.sw} > ${metrics.w}`);
  }

  // 4. Reduced motion hides autoplay tour button while preserving scene tabs
  await page.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await page.cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 960, deviceScaleFactor: 1, mobile: false });
  await page.goto(`${base}/`);
  assert(
    await page.evaluate(() => document.querySelector("[data-tour-toggle]")?.hidden === true),
    "Tour autoplay toggle should be hidden under prefers-reduced-motion",
  );

  console.log({ result: "PASS", checked: ["EN/DE scenes", "inert panes", "publish gate", "wallpapers", "bento tabs", "trust filter", "docs", "390px mobile overflow", "reduced motion"] });
} finally {
  await task.finish({ keep: [] });
}
