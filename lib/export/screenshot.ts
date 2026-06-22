import puppeteer from "puppeteer";

interface ScreenshotOptions {
  url: string;
  width: number;
  height: number;
}

/** Screenshots a /render/* page at an exact pixel size and returns PNG bytes. */
export async function screenshotPage({ url, width, height }: ScreenshotOptions): Promise<Buffer> {
  const browser = await puppeteer.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.goto(url, { waitUntil: "networkidle0" });
    await page.evaluate(() => document.fonts.ready);
    const png = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width, height } });
    return Buffer.from(png);
  } finally {
    await browser.close();
  }
}
