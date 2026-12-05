/** Focused probe: dump full axe color-contrast details. Usage: node scripts/axe-detail.mjs */
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";

const BASE = process.argv[2] || "http://localhost:4173";
const browser = await chromium.launch({ headless: true, channel: "msedge" });
const context = await browser.newContext();
const page = await context.newPage();
await page.setViewportSize({ width: 1280, height: 800 });
await page.goto(BASE, { waitUntil: "load" });
await page.waitForLoadState("networkidle");
await page.waitForTimeout(800);

const results = await new AxeBuilder({ page })
  .withRules(["color-contrast"])
  .analyze();

for (const v of results.violations) {
  console.log(`\n=== ${v.id} (${v.impact}) — ${v.nodes.length} node(s) ===`);
  for (const n of v.nodes) {
    console.log(`target: ${n.target.join(" ")}`);
    console.log(`html  : ${n.html.slice(0, 400)}`);
    console.log(`summary: ${n.failureSummary}`);
    const anyNode = n.any[0];
    if (anyNode?.data) console.log(`data  : ${JSON.stringify(anyNode.data)}`);
    console.log("─".repeat(50));
  }
}
if (!results.violations.length) console.log("no color-contrast violations at this viewport/state");

await browser.close();
