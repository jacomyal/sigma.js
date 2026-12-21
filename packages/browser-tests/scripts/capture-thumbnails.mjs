/* eslint-disable no-console */
/* global process */
/**
 * Captures a thumbnail of each website example, for the examples index and for social previews.
 *
 * Needs the website dev server running (`npm start` in packages/website). Usage:
 *   npm run thumbnails                       # every example
 *   npm run thumbnails -- core/events ...    # only these examples
 *   BASE_URL=http://localhost:4322 npm run thumbnails
 */
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WEBSITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../website");
const EXAMPLES_DIR = path.join(WEBSITE, "src/examples");
const OUTPUT_DIR = path.join(WEBSITE, "src/assets/examples");
const BASE_URL = process.env.BASE_URL ?? "http://localhost:4321";

// Half the recommended size for social previews (1200x630), at double density: same image size, with graphs and
// labels twice as large, to remain readable as small thumbnails.
const VIEWPORT = { width: 600, height: 315 };
const DEVICE_SCALE_FACTOR = 2;
// Get-started examples live in their guides, and the homepage demo has no page:
const SKIPPED_TOPICS = ["get-started", "homepage"];
// Examples that need some setup: extra URL params, a layout that only runs when asked from their controls,
// followed by a button to fit the view on the result, or a loader to wait for.
const GPU_LAYOUT = { layoutToggle: "Toggle GPU ForceAtlas2", fitButton: "Fit view" };
const SETUPS = {
  // The default dataset takes minutes to load and lay out without GPU:
  "core/fa2-gpu-datasets": { ...GPU_LAYOUT, query: "dataset=ca-grqc" },
  "core/fa2-gpu-layout": GPU_LAYOUT,
  "cookbook/embeddings-map": { loader: "#loader" },
};
const LAYOUT_DURATION = 20000;
const LOADER_TIMEOUT = 300000;

const allIds = fs
  .readdirSync(EXAMPLES_DIR, { recursive: true })
  .filter((file) => file.endsWith(".astro") && !path.basename(file).startsWith("_"))
  .map((file) => file.slice(0, -".astro".length).split(path.sep).join("/"))
  .filter((id) => !SKIPPED_TOPICS.includes(id.split("/")[0]))
  .sort();
const ids = process.argv.length > 2 ? process.argv.slice(2) : allIds;

const browser = await chromium.launch();
const failures = [];

for (const id of ids) {
  const page = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: DEVICE_SCALE_FACTOR });
  const { query, layoutToggle, fitButton, loader } = SETUPS[id] ?? {};
  try {
    await page.goto(`${BASE_URL}/embed/${id}/?stage-only${layoutToggle ? "&controls" : ""}${query ? `&${query}` : ""}`);
    // Some examples run a layout before drawing anything:
    await page.waitForSelector("#sigma-container canvas", { timeout: 60000 });
    if (layoutToggle) {
      await page.getByRole("button", { name: layoutToggle }).click({ timeout: 60000 });
      await page.waitForTimeout(LAYOUT_DURATION);
      await page.getByRole("button", { name: fitButton }).click();
    }
    if (loader) await page.waitForSelector(loader, { state: "hidden", timeout: LOADER_TIMEOUT });
    await page.addStyleTag({ content: "astro-dev-toolbar, #controls { display: none !important; }" });
    // Map tiles and images load after the first frame:
    await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(1500);

    const file = path.join(OUTPUT_DIR, `${id}.jpg`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await page.screenshot({ path: file, type: "jpeg", quality: 85 });
    console.log(`ok   ${id}`);
  } catch (error) {
    failures.push(id);
    console.log(`FAIL ${id}: ${error.message.split("\n")[0]}`);
  }
  await page.close();
}

await browser.close();
if (failures.length) {
  console.log(`\n${failures.length} failed: ${failures.join(" ")}`);
  process.exitCode = 1;
}
