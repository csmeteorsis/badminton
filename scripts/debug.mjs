/**
 * Playwright debug suite for the BAT site.
 * Usage: node scripts/debug.mjs [baseUrl]
 * Produces console output + debug-report.json + screenshots in debug-artifacts/
 */
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.argv[2] || process.env.BASE_URL || "http://localhost:4173";
const ARTIFACTS = path.resolve("debug-artifacts");
fs.mkdirSync(ARTIFACTS, { recursive: true });

const report = {
  baseUrl: BASE,
  timestamp: new Date().toISOString(),
  consoleMessages: [],
  failedRequests: [],
  httpErrors: [],
  viewports: {},
  interactions: {},
  axe: {},
  performance: {},
};

// Launch: prefer local Edge, then Chrome, then bundled Chromium.
let browser;
const attempts = [{ channel: "msedge" }, { channel: "chrome" }, {}];
for (const opts of attempts) {
  try {
    browser = await chromium.launch({ headless: true, ...opts });
    console.log(`browser: ${opts.channel || "bundled chromium"}`);
    break;
  } catch (e) {
    console.log(`launch failed (${opts.channel || "bundled"}): ${String(e.message).split("\n")[0]}`);
  }
}
if (!browser) {
  console.error("No browser available. Run: npx playwright install chromium");
  process.exit(1);
}

async function newPage(context, viewport) {
  const page = await context.newPage();
  await page.setViewportSize(viewport);

  page.on("console", (msg) => {
    if (["error", "warning"].includes(msg.type())) {
      report.consoleMessages.push({ viewport: `${viewport.width}`, type: msg.type(), text: msg.text().slice(0, 300) });
    }
  });
  page.on("pageerror", (err) => {
    report.consoleMessages.push({ viewport: `${viewport.width}`, type: "pageerror", text: String(err).slice(0, 300) });
  });
  page.on("requestfailed", (req) => {
    report.failedRequests.push({ url: req.url().slice(0, 140), error: req.failure()?.errorText });
  });
  page.on("response", (res) => {
    if (res.status() >= 400) {
      report.httpErrors.push({ status: res.status(), url: res.url().slice(0, 140) });
    }
  });
  return page;
}

try {
  /* ---------- 1. Responsive checks at 375 / 768 / 1280 ---------- */
  var context = await browser.newContext();
for (const vp of [{ width: 375, height: 812 }, { width: 768, height: 1024 }, { width: 1280, height: 800 }]) {
  const page = await newPage(context, vp);
  const t0 = Date.now();
  await page.goto(BASE, { waitUntil: "load" });
  const loadMs = Date.now() - t0;

  const metrics = await page.evaluate(() => {
    const imgs = [...document.images];
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      domNodes: document.querySelectorAll("*").length,
      images: imgs.length,
      imagesLoaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length,
      h1Count: document.querySelectorAll("h1").length,
      buttonsWithoutLabel: [...document.querySelectorAll("button")].filter(
        (b) => !b.textContent.trim() && !b.getAttribute("aria-label")
      ).length,
    };
  });

  // Overflow culprits, if any
  const overflowers = await page.evaluate(() =>
    [...document.querySelectorAll("body *")]
      .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1)
      .slice(0, 5)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)}`)
  );

  // Hamburger visibility heuristic
  const burger = page.locator('[aria-controls="mobile-menu"]');
  const burgerVisible = await burger.isVisible();

  await page.screenshot({ path: path.join(ARTIFACTS, `viewport-${vp.width}.png`), fullPage: false });

  report.viewports[vp.width] = {
    loadMs,
    horizontalOverflow: metrics.scrollWidth > metrics.innerWidth,
    overflowers,
    ...metrics,
    burgerVisible,
  };
  await page.close();
}

/* ---------- 2. Interactions on mobile (375) ---------- */
{
  const page = await newPage(context, { width: 375, height: 812 });
  await page.goto(BASE, { waitUntil: "load" });

  const R = report.interactions;

  // 2a. Mobile menu
  await page.click('[aria-controls="mobile-menu"]');
  const menuOpen = await page.locator("#mobile-menu").isVisible();
  await page.keyboard.press("Escape");
  const menuClosedByEsc = !(await page.locator("#mobile-menu").isVisible());
  R.mobileMenu = { opens: menuOpen, closesOnEscape: menuClosedByEsc };

  // 2b. Anchor navigation
  await page.click('nav >> text=Services').catch(() => {});
  // (desktop nav hidden at 375 — use mobile menu item instead)
  await page.click('[aria-controls="mobile-menu"]');
  await page.click('#mobile-menu >> text=Gallery');
  await page.waitForTimeout(900); // smooth scroll
  R.anchorNav = {
    hash: new URL(page.url()).hash,
    galleryInView: await page.locator("#gallery").evaluate((el) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    }),
  };

  // 2c. FAQ accordion
  const q2 = page.locator("#faq-button-1");
  await q2.scrollIntoViewIfNeeded();
  const before = await q2.getAttribute("aria-expanded");
  await q2.click();
  await page.waitForTimeout(500);
  const after = await q2.getAttribute("aria-expanded");
  const panelH = await page.locator("#faq-panel-1").evaluate((el) => Math.round(el.getBoundingClientRect().height));
  R.faqAccordion = { before, after, panelHeight: panelH, opens: after === "true" && panelH > 20 };

  // 2d. Form: HTML validation blocks empty submit
  await page.locator("#register").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.click("#register form >> text=book room now");
  await page.waitForTimeout(300);
  const invalidFields = await page.evaluate(() =>
    [...document.querySelectorAll("#register form :invalid")].map((el) => el.id || el.name).filter(Boolean)
  );
  const emptySubmitBlocked = (await page.locator("#register form").count()) > 0 && invalidFields.length > 0;

  // 2e. Form: successful submit (radios are sr-only — click the label pill)
  await page.fill("#name", "Alex Rivera");
  await page.fill("#email", "alex@campus.edu");
  await page.fill("#date", "2026-12-10");
  await page.locator('label:has(input[name="intent"][value="course"])').click();
  const intentChecked = await page.isChecked('input[name="intent"][value="course"]');
  await page.click("#register form >> text=book room now");
  await page.waitForTimeout(400);
  const successText = await page.locator('#register [role="status"]').innerText().catch(() => null);
  R.registrationForm = {
    emptySubmitBlocked,
    invalidFieldsOnEmptySubmit: invalidFields,
    intentRadioSelectable: intentChecked,
    successShown: !!successText,
    successText: successText?.slice(0, 60),
  };

  // 2f. Newsletter
  await page.fill("#newsletter-email", "sam@campus.edu");
  await page.click('section:has(#newsletter-title) button[type="submit"]');
  await page.waitForTimeout(400);
  R.newsletter = {
    confirmed: await page.locator('section:has(#newsletter-title) [role="status"]').isVisible().catch(() => false),
  };

  await page.screenshot({ path: path.join(ARTIFACTS, "mobile-after-interactions.png") });
  await page.close();
}

/* ---------- 3. Performance + page weight (desktop) ---------- */
{
  const page = await newPage(context, { width: 1280, height: 800 });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Network.enable");

  let transferBytes = 0;
  cdp.on("Network.loadingFinished", (e) => { transferBytes += e.encodedDataLength || 0; });

  await page.goto(BASE, { waitUntil: "load" });
  // Force lazy content by scrolling through
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");

  const perf = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0]?.toJSON() || {};
    const paint = performance.getEntriesByType("paint");
    const resources = performance.getEntriesByType("resource");
    return {
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd || 0),
      loadEvent: Math.round(nav.loadEventEnd || 0),
      firstPaint: Math.round(paint.find((p) => p.name === "first-paint")?.startTime || 0),
      firstContentfulPaint: Math.round(paint.find((p) => p.name === "first-contentful-paint")?.startTime || 0),
      requests: resources.length,
      transferMB: null, // filled from CDP below
      largestImage: Math.max(0, ...resources.filter((r) => r.initiatorType === "img" || /\.jpe?g|\.png|\.webp/.test(r.name)).map((r) => Math.round(r.decodedBodyLength / 1024))),
    };
  });
  perf.transferMB = +(transferBytes / 1024 / 1024).toFixed(2);
  report.performance = perf;
  await page.close();
}

/* ---------- 4. axe accessibility scan (desktop + mobile) ---------- */
async function axeScan(viewport, tags) {
  const page = await newPage(context, viewport);
  let out = null;
  for (let attempt = 1; attempt <= 2 && !out; attempt++) {
    try {
      await page.goto(BASE, { waitUntil: "load" });
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(500);
      let builder = new AxeBuilder({ page });
      if (tags) builder = builder.withTags(tags);
      out = await builder.analyze();
    } catch (e) {
      console.log(`axe scan retry ${attempt} @${viewport.width}px: ${String(e.message).split("\n")[0]}`);
      if (page.isClosed()) break;
      await page.reload({ waitUntil: "load" }).catch(() => {});
    }
  }
  await page.close().catch(() => {});
  if (!out) return [{ id: "scan-failed", impact: null, help: "axe could not complete", nodes: 0 }];
  return out.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.length,
    sample: v.nodes[0]?.target?.join(" "),
  }));
}

report.axe.desktop = { violations: await axeScan({ width: 1280, height: 800 }) };
report.axe.mobile = { violations: await axeScan({ width: 375, height: 812 }, ["wcag2a", "wcag2aa", "wcag21aa"]) };
} catch (e) {
  report.fatal = String(e.stack || e.message || e).slice(0, 2000);
  console.error(`\n✗ phase failed: ${String(e.message).split("\n")[0]}`);
} finally {
  fs.writeFileSync(path.resolve("debug-report.json"), JSON.stringify(report, null, 2));
}

await context?.close().catch(() => {});
await browser.close().catch(() => {});

/* ---------- Pretty summary ---------- */
const line = "─".repeat(58);
console.log(`\n${line}\n BAT DEBUG REPORT — ${BASE}\n${line}`);

for (const [w, v] of Object.entries(report.viewports)) {
  console.log(`\n● ${w}px — load ${v.loadMs}ms | overflow: ${v.horizontalOverflow ? "YES ✗" : "no ✓"} | imgs ${v.imagesLoaded}/${v.images} | nodes ${v.domNodes} | burger: ${v.burgerVisible}`);
  if (v.overflowers.length) console.log(`   overflowers: ${v.overflowers.join(", ")}`);
}

console.log(`\n● interactions`);
console.log(`  mobile menu   : opens=${report.interactions.mobileMenu?.opens} esc-close=${report.interactions.mobileMenu?.closesOnEscape}`);
console.log(`  anchor nav    : hash=${report.interactions.anchorNav?.hash} inView=${report.interactions.anchorNav?.galleryInView}`);
console.log(`  faq accordion : opens=${report.interactions.faqAccordion?.opens} (panel ${report.interactions.faqAccordion?.panelHeight}px)`);
console.log(`  form          : empty-blocked=${report.interactions.registrationForm?.emptySubmitBlocked} success=${report.interactions.registrationForm?.successShown}`);
console.log(`  newsletter    : confirmed=${report.interactions.newsletter?.confirmed}`);

console.log(`\n● performance  DCL ${report.performance.domContentLoaded}ms | FCP ${report.performance.firstContentfulPaint}ms | ${report.performance.requests} reqs | ${report.performance.transferMB} MB transferred`);

console.log(`\n● console/page errors: ${report.consoleMessages.length} | failed requests: ${report.failedRequests.length} | HTTP >=400: ${report.httpErrors.length}`);
[...report.consoleMessages, ...report.failedRequests.map((f) => ({ type: "requestfailed", text: `${f.url} (${f.error})` })), ...report.httpErrors.map((h) => ({ type: `http ${h.status}`, text: h.url }))]
  .slice(0, 12)
  .forEach((m) => console.log(`   [${m.type}] ${m.text}`));

const axeAll = [...(report.axe.desktop?.violations || []), ...(report.axe.mobile?.violations || [])];
console.log(`\n● axe violations: ${axeAll.length}`);
axeAll.forEach((v) => console.log(`   [${v.impact || "?"}] ${v.id} ×${v.nodes} — ${v.help}`));

console.log(`\n✓ full report → debug-report.json | screenshots → debug-artifacts/\n`);
