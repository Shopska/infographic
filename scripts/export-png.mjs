// Phase 1 export helper: screenshots a /render/* route at an exact pixel
// size and writes a PNG. Requires a Next.js dev/start server already
// running (see package.json "export:*" scripts).
import puppeteer from "puppeteer";

const [, , routePath, widthArg, heightArg, outPath] = process.argv;

if (!routePath || !widthArg || !heightArg || !outPath) {
  console.error("Usage: node scripts/export-png.mjs <routePath> <width> <height> <outPath> [baseUrl]");
  process.exit(1);
}

const baseUrl = process.argv[7] ?? "http://localhost:3100";
const width = Number(widthArg);
const height = Number(heightArg);

const browser = await puppeteer.launch({ headless: "new" });
try {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(`${baseUrl}${routePath}`, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width, height } });
  console.log(`Wrote ${outPath}`);
} finally {
  await browser.close();
}
