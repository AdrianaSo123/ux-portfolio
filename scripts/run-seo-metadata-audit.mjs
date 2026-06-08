import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const OUT = path.join(process.cwd(), "sprints/artifacts/sprint3/qa/seo-metadata-report.md");

const routes = [
  "/",
  "/work",
  "/work/onboarding-activation-redesign",
  "/work/enterprise-workflow-navigation-redesign",
  "/work/pattern-library-adoption-improvement",
  "/about",
  "/contact",
  "/resume",
  "/404"
];

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

const rows = [];

try {
  for (const route of routes) {
    await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
    const data = await page.evaluate(() => {
      const title = document.title || "";
      const description = document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "";
      const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute("content") ?? "";
      return { title, description, canonical, ogImage };
    });

    rows.push({
      route,
      ...data,
      pass: Boolean(data.title && data.description)
    });
  }
} finally {
  await browser.close();
}

const lines = [];
lines.push("# Sprint 3 SEO and Metadata Report");
lines.push("");
lines.push(`Audited base URL: ${BASE_URL}`);
lines.push("");
lines.push("## Results");
for (const row of rows) {
  lines.push(`- ${row.route}: pass=${row.pass ? "yes" : "no"}`);
  lines.push(`  - title: ${row.title || "MISSING"}`);
  lines.push(`  - description: ${row.description || "MISSING"}`);
  lines.push(`  - canonical: ${row.canonical || "MISSING"}`);
  lines.push(`  - og:image: ${row.ogImage || "MISSING"}`);
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, lines.join("\n"));
console.log(`Saved ${OUT}`);
