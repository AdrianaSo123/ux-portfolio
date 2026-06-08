import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const OUTPUT_FILE = path.join(process.cwd(), "sprints/artifacts/sprint3/qa/analytics-events.json");

function validateEvent(event) {
  const requiredCommon = ["event_name", "page_path", "timestamp", "device_type"];
  const missingCommon = requiredCommon.filter((k) => !(k in event));

  const eventSpecific = {
    view_work_click: ["cta_location"],
    case_study_open: ["case_study_slug"],
    contact_click: ["channel_type"],
    resume_download: ["file_version"]
  };

  const requiredSpecific = eventSpecific[event.event_name] ?? [];
  const missingSpecific = requiredSpecific.filter((k) => !(k in event));

  return {
    valid: missingCommon.length === 0 && missingSpecific.length === 0,
    missingCommon,
    missingSpecific
  };
}

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await context.newPage();
const captured = [];

async function readWindowEvents() {
  const events = await page.evaluate(() => {
    const w = window;
    return Array.isArray(w.__analyticsEvents) ? w.__analyticsEvents : [];
  });
  for (const event of events) {
    captured.push(event);
  }
  await page.evaluate(() => {
    window.__analyticsEvents = [];
  });
}

try {
  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
  await page.click('[data-testid="home-view-work"]');
  await readWindowEvents();

  await page.waitForURL(/\/work$/);
  await page.click('[data-testid="work-read-onboarding-activation-redesign"]');
  await page.waitForURL(/onboarding-activation-redesign/);
  await readWindowEvents();

  await page.goto(`${BASE_URL}/contact`, { waitUntil: "networkidle" });
  await page.click('[data-testid="contact-email"]', { noWaitAfter: true });
  await page.click('[data-testid="contact-linkedin"]', { noWaitAfter: true });
  await readWindowEvents();

  await page.goto(`${BASE_URL}/resume`, { waitUntil: "networkidle" });
  await page.click('[data-testid="resume-download"]', { noWaitAfter: true });
  await readWindowEvents();
} finally {
  await context.close();
  await browser.close();
}

const validations = captured.map((event) => ({ event, validation: validateEvent(event) }));
const requiredEventTypes = ["view_work_click", "case_study_open", "contact_click", "resume_download"];
const eventTypeCoverage = Object.fromEntries(
  requiredEventTypes.map((eventType) => [
    eventType,
    validations.some((v) => v.event.event_name === eventType)
  ])
);
const summary = {
  total: validations.length,
  valid: validations.filter((v) => v.validation.valid).length,
  invalid: validations.filter((v) => !v.validation.valid).length,
  eventTypeCoverage
};

fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
fs.writeFileSync(
  OUTPUT_FILE,
  JSON.stringify(
    {
      summary,
      validations
    },
    null,
    2
  )
);

console.log(`Saved analytics events to ${OUTPUT_FILE}`);
console.log(summary);
