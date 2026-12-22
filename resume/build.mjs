// Prints each resume version to public/resume/ as a one-page A4 PDF.
// Usage: node resume/build.mjs            builds every version below
//        node resume/build.mjs v2         builds only the named version
// Needs Google Chrome and puppeteer-core (PUPPETEER_PATH / CHROME_PATH can override).
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { mkdirSync } from "node:fs";

const VERSIONS = {
  v1: ["resume.html", "Md-Owais-Athar-Resume.pdf"], // first design (two columns)
  v2: ["resume-v2.html", "Md-Owais-Athar-Resume-v2.pdf"], // same design, ATS reading order
  ats: ["resume-ats.html", "Md-Owais-Athar-Resume-ATS.pdf"], // plain single column for job portals
  v3: ["resume-v3.html", "Md-Owais-Athar-Resume-v3.pdf"], // v2 design, wording rewritten around results
  "ats-v3": ["resume-ats-v3.html", "Md-Owais-Athar-Resume-ATS-v3.pdf"], // ATS layout with the v3 wording
  v4: ["resume-v4.html", "Md-Owais-Athar-Resume-v4.pdf"], // four best projects, ERP modules, no semicolons
  "ats-v4": ["resume-ats-v4.html", "Md-Owais-Athar-Resume-ATS-v4.pdf"], // ATS layout with the v4 wording
  v5: ["resume-v5.html", "Md-Owais-Athar-Resume-v5.pdf"], // new summary, Job Drive, certificate links, new-tab links
  "ats-v5": ["resume-ats-v5.html", "Md-Owais-Athar-Resume-ATS-v5.pdf"], // ATS layout with the v5 wording
};

const puppeteer = (await import(process.env.PUPPETEER_PATH || "puppeteer-core")).default;
const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "..", "public", "resume");
mkdirSync(outDir, { recursive: true });

const wanted = process.argv.slice(2);
const names = wanted.length ? wanted : Object.keys(VERSIONS);

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
for (const name of names) {
  const [src, pdf] = VERSIONS[name] ?? [];
  if (!src) throw new Error(`unknown version "${name}" (use ${Object.keys(VERSIONS).join(", ")})`);
  const page = await browser.newPage();
  await page.setViewport({ width: 794, height: 1123 }); // A4 at 96 dpi
  await page.goto(pathToFileURL(join(here, src)).href, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMediaType("print");

  // A4 at 96 dpi is 1123px tall: report where the lowest content ends.
  const used = await page.evaluate(() =>
    Math.ceil(Math.max(...[...document.body.querySelectorAll("*")].filter((e) => !e.children.length && e.textContent.trim()).map((e) => e.getBoundingClientRect().bottom)))
  );
  const out = join(outDir, pdf);
  await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
  console.log(`${name}: content ends at ${used}px of 1123px -> ${out}`);
  await page.close();
}
await browser.close();
