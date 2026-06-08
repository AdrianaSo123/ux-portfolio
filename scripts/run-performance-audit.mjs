import fs from "node:fs";
import path from "node:path";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const OUT = path.join(process.cwd(), "sprints/artifacts/sprint3/qa/performance-report.md");
const RUNS = 3;

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new"] });
const opts = {
  logLevel: "error",
  output: "json",
  onlyCategories: ["performance", "accessibility", "seo", "best-practices"],
  port: chrome.port,
  formFactor: "mobile",
  screenEmulation: {
    mobile: true,
    width: 375,
    height: 667,
    deviceScaleFactor: 2,
    disabled: false
  }
};

const perf = [];
const acc = [];
const seo = [];
const best = [];
const lcp = [];
const cls = [];
const inp = [];

try {
  for (let i = 0; i < RUNS; i += 1) {
    const runner = await lighthouse(`${BASE_URL}/`, opts);
    const report = runner.lhr;

    perf.push((report.categories.performance.score ?? 0) * 100);
    acc.push((report.categories.accessibility.score ?? 0) * 100);
    seo.push((report.categories.seo.score ?? 0) * 100);
    best.push((report.categories["best-practices"].score ?? 0) * 100);

    lcp.push(report.audits["largest-contentful-paint"].numericValue / 1000);
    cls.push(report.audits["cumulative-layout-shift"].numericValue);
    inp.push(report.audits["interaction-to-next-paint"].numericValue);
  }
} finally {
  await chrome.kill();
}

const med = {
  performance: median(perf),
  accessibility: median(acc),
  seo: median(seo),
  bestPractices: median(best),
  lcp: median(lcp),
  cls: median(cls),
  inp: median(inp)
};

const lines = [];
lines.push("# Sprint 3 Performance Report");
lines.push("");
lines.push(`Measured URL: ${BASE_URL}/`);
lines.push(`Runs: ${RUNS}`);
lines.push("");
lines.push("## Median Scores");
lines.push(`- Performance: ${med.performance.toFixed(1)}`);
lines.push(`- Accessibility: ${med.accessibility.toFixed(1)}`);
lines.push(`- SEO: ${med.seo.toFixed(1)}`);
lines.push(`- Best Practices: ${med.bestPractices.toFixed(1)}`);
lines.push("");
lines.push("## Median Core Web Vitals");
lines.push(`- LCP (s): ${med.lcp.toFixed(2)}`);
lines.push(`- CLS: ${med.cls.toFixed(3)}`);
lines.push(`- INP (ms): ${med.inp.toFixed(0)}`);
lines.push("");
lines.push("## Run Data");
for (let i = 0; i < RUNS; i += 1) {
  lines.push(`- Run ${i + 1}: Perf=${perf[i].toFixed(1)}, Acc=${acc[i].toFixed(1)}, SEO=${seo[i].toFixed(1)}, Best=${best[i].toFixed(1)}, LCP=${lcp[i].toFixed(2)}s, CLS=${cls[i].toFixed(3)}, INP=${inp[i].toFixed(0)}ms`);
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, lines.join("\n"));
console.log(`Saved ${OUT}`);
