/**
 * The Lighthouse configuration of the project.
 *
 * The budgets are the ones the constitution fixes, measured on a production build
 * under simulated mobile throttling. The audit is the gate of the performance of
 * the interface, so the run fails when a metric leaves its budget.
 */

/** The budgets of the constitution: the score of a category and the value of a metric. */
export const budgets = {
  "categories:performance": { minScore: 0.9 },
  "categories:accessibility": { minScore: 1 },
  "categories:best-practices": { minScore: 0.9 },
  "categories:seo": { minScore: 0.9 },
  "largest-contentful-paint": { maxNumericValue: 2500 },
  "total-blocking-time": { maxNumericValue: 200 },
  "cumulative-layout-shift": { maxNumericValue: 0.1 }
};

/** How the page is measured: a production build, on a phone, over a throttled network. */
export const collection = {
  url: process.env.LIGHTHOUSE_URL ?? "http://localhost:3000/",
  runs: Number(process.env.LIGHTHOUSE_RUNS ?? 3),
  settings: {
    formFactor: "mobile",
    screenEmulation: {
      mobile: true,
      width: 360,
      height: 640,
      deviceScaleFactor: 2,
      disabled: false
    },
    throttling: {
      rttMs: 150,
      throughputKbps: 1638.4,
      requestLatencyMs: 562.5,
      downloadThroughputKbps: 1474.56,
      uploadThroughputKbps: 675,
      cpuSlowdownMultiplier: 4,
      throttlingMethod: "simulate"
    },
    chromeFlags: "--headless --no-sandbox --disable-gpu"
  }
};

export default {
  ci: {
    collect: {
      url: [collection.url],
      numberOfRuns: collection.runs,
      settings: collection.settings
    },
    assert: {
      assertions: Object.fromEntries(
        Object.entries(budgets).map(([audit, budget]) => [audit, ["error", budget]])
      )
    },
    output: [
      { output: "json", path: ".lighthouse/report.json" },
      { output: "html", path: ".lighthouse/report.html" }
    ]
  }
};
