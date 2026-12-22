// Builds the resume served by the portfolio from resume/resume.html:
//   public/resume/Md-Owais-Athar-Resume.pdf   (one A4 page, downloaded from the navbar)
//   public/resume/Md-Owais-Athar-Resume.html  (opened in a new tab from the hero)
// Usage: node resume/build.mjs   (needs Google Chrome and puppeteer-core;
//        PUPPETEER_PATH / CHROME_PATH can override where they are)
// Earlier resume versions are kept on the resume_version branch.
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { copyFileSync, mkdirSync } from "node:fs";

const puppeteer = (await import(process.env.PUPPETEER_PATH || "puppeteer-core")).default;
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "resume.html");
const outDir = join(here, "..", "public", "resume");
const pdf = join(outDir, "Md-Owais-Athar-Resume.pdf");
const html = join(outDir, "Md-Owais-Athar-Resume.html");
mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage();
await page.setViewport({ width: 794, height: 1123 }); // A4 at 96 dpi
await page.goto(pathToFileURL(src).href, { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
await page.emulateMediaType("print");

// Report where the lowest text ends: it must stay under 1123px to fit one page.
const used = await page.evaluate(() =>
  Math.ceil(
    Math.max(
      ...[...document.body.querySelectorAll("*")]
        .filter((e) => !e.children.length && e.textContent.trim())
        .map((e) => e.getBoundingClientRect().bottom)
    )
  )
);
await page.pdf({ path: pdf, format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
copyFileSync(src, html);
console.log(`content ends at ${used}px of 1123px`);
console.log("saved", pdf);
console.log("saved", html);
