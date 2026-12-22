/**
 * The performance gate of the project.
 *
 * The page is measured with Lighthouse on a production build, under simulated mobile
 * throttling, and the run fails when a metric leaves the budget of the constitution.
 * The budgets and the settings live in lighthouse.config.js, so that the gate and the
 * constitution state the same numbers.
 */
import { spawn } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { budgets, collection } from "../lighthouse.config.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = resolve(root, ".lighthouse");
const cli = resolve(root, "node_modules", "lighthouse", "cli", "index.js");

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[middle - 1] + sorted[middle]) / 2 : sorted[middle];
};

const runCli = (run) =>
  new Promise((resolveRun, rejectRun) => {
    const { throttling, chromeFlags } = collection.settings;
    const base = resolve(outputDirectory, `run-${run}`);
    const args = [
      cli,
      collection.url,
      "--quiet",
      `--output=json`,
      `--output=html`,
      `--output-path=${base}`,
      `--chrome-flags=${chromeFlags}`,
      `--throttling-method=${throttling.throttlingMethod}`,
      `--throttling.rttMs=${throttling.rttMs}`,
      `--throttling.throughputKbps=${throttling.throughputKbps}`,
      `--throttling.requestLatencyMs=${throttling.requestLatencyMs}`,
      `--throttling.downloadThroughputKbps=${throttling.downloadThroughputKbps}`,
      `--throttling.uploadThroughputKbps=${throttling.uploadThroughputKbps}`,
      `--throttling.cpuSlowdownMultiplier=${throttling.cpuSlowdownMultiplier}`,
      `--screenEmulation.mobile=${collection.settings.screenEmulation.mobile}`,
      `--screenEmulation.width=${collection.settings.screenEmulation.width}`,
      `--screenEmulation.height=${collection.settings.screenEmulation.height}`,
      `--screenEmulation.deviceScaleFactor=${collection.settings.screenEmulation.deviceScaleFactor}`
    ];

    const child = spawn(process.execPath, args, { cwd: root, stdio: "inherit" });
    child.on("error", rejectRun);
    child.on("close", (code) => {
      if (code !== 0) {
        rejectRun(new Error(`Lighthouse finished with the exit code ${code}`));
        return;
      }
      resolveRun(`${base}.report.json`);
    });
  });

await mkdir(outputDirectory, { recursive: true });

const reports = [];
for (let run = 1; run <= collection.runs; run += 1) {
  console.log(`Lighthouse, run ${run} of ${collection.runs}: ${collection.url}`);
  reports.push(JSON.parse(await readFile(await runCli(run), "utf8")));
}

const measured = new Map();

for (const [audit, budget] of Object.entries(budgets)) {
  const values = reports.map((report) => {
    if (audit.startsWith("categories:")) {
      return report.categories[audit.slice("categories:".length)].score * 100;
    }
    return report.audits[audit].numericValue;
  });
  const value = median(values);
  const limit = budget.minScore !== undefined ? budget.minScore * 100 : budget.maxNumericValue;
  const withinBudget = budget.minScore !== undefined ? value >= limit : value <= limit;
  measured.set(audit, {
    value,
    limit,
    withinBudget,
    unit: budget.minScore !== undefined ? "score" : "ms"
  });
}

const rows = [...measured.entries()].map(([audit, result]) => ({
  audit,
  measured: Number(result.value.toFixed(2)),
  budget: result.unit === "score" ? `>= ${result.limit}` : `<= ${result.limit} ${result.unit}`,
  verdict: result.withinBudget ? "PASS" : "FAIL"
}));

await writeFile(
  resolve(outputDirectory, "summary.json"),
  `${JSON.stringify({ url: collection.url, runs: collection.runs, results: rows }, null, 2)}\n`,
  "utf8"
);

console.table(rows);

const failures = rows.filter((row) => row.verdict === "FAIL");
if (failures.length > 0) {
  console.error(`${failures.length} measurement(s) left the budget of the constitution.`);
  process.exitCode = 1;
} else {
  console.log("Every measurement is inside the budget of the constitution.");
}
