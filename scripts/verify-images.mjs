import puppeteer from "puppeteer-core";
import path from "node:path";
import fs from "node:fs";
const outDir = path.resolve(".shots");
fs.mkdirSync(outDir, { recursive: true });
const URL = "http://localhost:5178/";
const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new", args: ["--no-sandbox"] });

async function shoot(name, selector) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(URL, { waitUntil: "networkidle0" });
  await new Promise(r => setTimeout(r, 1000));
  const el = await page.$(selector);
  await el.screenshot({ path: path.join(outDir, `${name}.png`) });
  console.log(`saved ${name}.png`);
  await page.close();
}

await shoot("hero-visual", "#top");
await shoot("about-visual", "#about");
await shoot("projects-visual", "#projects");
await browser.close();
console.log("done");
