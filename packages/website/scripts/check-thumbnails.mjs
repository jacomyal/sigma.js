/* eslint-disable no-console */
/* global process */
/**
 * Checks that every example listed on /examples, i.e. having its own page, has its thumbnail. Thumbnails are
 * captured by `npm run thumbnails` in packages/browser-tests.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WEBSITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAGES_DIR = path.join(WEBSITE, "src/content/docs/examples");
const THUMBNAILS_DIR = path.join(WEBSITE, "src/assets/examples");

const missing = fs
  .readdirSync(PAGES_DIR, { recursive: true })
  .filter((file) => file.endsWith(".mdx") && file !== "index.mdx")
  .map((file) => file.slice(0, -".mdx".length).split(path.sep).join("/"))
  .filter((id) => !fs.existsSync(path.join(THUMBNAILS_DIR, `${id}.jpg`)))
  .sort();

if (missing.length) {
  console.error(`Missing example thumbnails: ${missing.join(" ")}`);
  console.error(`Capture them with: npm run thumbnails --workspace=@sigma/browser-tests -- ${missing.join(" ")}`);
  process.exitCode = 1;
}
