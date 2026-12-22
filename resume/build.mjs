// Prints resume/resume.html to public/resume/Md-Owais-Athar-Resume.pdf (one A4 page).
// Usage: node resume/build.mjs   (needs Google Chrome and puppeteer-core)
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { mkdirSync } from "node:fs";

const puppeteer = (await import(process.env.PUPPETEER_PATH || "puppeteer-core")).default;
const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "public", "resume", "Md-Owais-Athar-Resume.pdf");
mkdirSync(dirname(out), { recursive: true });

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage();
await page.goto(pathToFileURL(join(here, "resume.html")).href, { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
await page.emulateMediaType("print");

// A4 at 96 dpi is 1123px tall; report how full the page is.
const used = await page.evaluate(() => Math.ceil(document.querySelector(".cols").getBoundingClientRect().bottom));
const cols = await page.evaluate(() => [...document.querySelectorAll("aside, main")].map((e) => Math.ceil(e.getBoundingClientRect().bottom)));
console.log(`height used: ${used}px of 1123px (aside ends ${cols[0]}, main ends ${cols[1]})`);

await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
console.log("saved", out);
await browser.close();
