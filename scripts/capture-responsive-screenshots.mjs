import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const OUTPUT_DIR = path.join(process.cwd(), "sprints/artifacts/sprint3/qa/screenshots");

const viewports = [
  { name: "mobile", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1280, height: 800 }
];

const routes = [
  "/",
  "/work",
  "/work/onboarding-activation-redesign",
  "/about",
  "/contact",
  "/resume",
  "/404"
];

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const browser = await chromium.launch({ headless: true });

try {
  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
    const page = await context.newPage();

    for (const route of routes) {
      await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
      const safeRoute = route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "-");
      const fileName = `${viewport.name}-${safeRoute}.png`;
      await page.screenshot({ path: path.join(OUTPUT_DIR, fileName), fullPage: true });
    }

    await context.close();
  }
} finally {
  await browser.close();
}

console.log(`Saved screenshots to ${OUTPUT_DIR}`);
