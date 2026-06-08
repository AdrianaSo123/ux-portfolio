import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const OUT = path.join(process.cwd(), "sprints/artifacts/sprint3/qa/accessibility-report.md");

const routes = [
  "/",
  "/work",
  "/work/onboarding-activation-redesign",
  "/about",
  "/contact",
  "/resume",
  "/404"
];

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await context.newPage();

const rows = [];
let totalCritical = 0;

try {
  for (const route of routes) {
    await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page }).analyze();
    const critical = results.violations.filter((v) => v.impact === "critical").length;
    const serious = results.violations.filter((v) => v.impact === "serious").length;
    totalCritical += critical;

    // Keyboard traversal smoke: tab through first 5 focusable controls.
    const focusTrail = [];
    for (let i = 0; i < 5; i += 1) {
      await page.keyboard.press("Tab");
      const active = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el) return "none";
        const tag = el.tagName.toLowerCase();
        const id = el.id ? `#${el.id}` : "";
        const testId = el.getAttribute("data-testid");
        return `${tag}${id}${testId ? `[data-testid=${testId}]` : ""}`;
      });
      focusTrail.push(active);
    }

    rows.push({ route, critical, serious, violations: results.violations.length, focusTrail });
  }
} finally {
  await context.close();
  await browser.close();
}

const lines = [];
lines.push("# Sprint 3 Accessibility Report");
lines.push("");
lines.push(`Generated against ${BASE_URL}`);
lines.push("");
lines.push("## Summary");
lines.push(`- Routes audited: ${rows.length}`);
lines.push(`- Total critical violations: ${totalCritical}`);
lines.push(`- Pass condition (critical = 0): ${totalCritical === 0 ? "pass" : "fail"}`);
lines.push("");
lines.push("## Automated Audit Results");
for (const row of rows) {
  lines.push(`- ${row.route}: critical=${row.critical}, serious=${row.serious}, total=${row.violations}`);
}
lines.push("");
lines.push("## Keyboard Traversal Notes");
for (const row of rows) {
  lines.push(`- ${row.route}: ${row.focusTrail.join(" -> ")}`);
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, lines.join("\n"));
console.log(`Saved ${OUT}`);
