import puppeteer from "puppeteer-core";
import fs from "node:fs";

const sites = [
  { slug: "ember-oak", url: "https://ember-and-oak-restaurant-lime.vercel.app/" },
  { slug: "northline-fitness", url: "https://northline-fitness.vercel.app/" },
  { slug: "atelier-estates", url: "https://atelier-estates-sigma.vercel.app/" },
];

const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});

for (const s of sites) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });
  try {
    await page.goto(s.url, { waitUntil: "networkidle0", timeout: 30000 });
    await new Promise(r => setTimeout(r, 1500)); // let fonts/images settle
    // screenshot the top portion in 16/10 ratio (1280x800)
    await page.screenshot({ path: `public/assets/projects/${s.slug}.png`, clip: { x: 0, y: 0, width: 1280, height: 800 } });
    console.log(`captured ${s.slug}`);
  } catch (e) {
    console.error(`FAILED ${s.slug}: ${e.message}`);
  }
  await page.close();
}
await browser.close();
console.log("done");
