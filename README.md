# owii-codes.github.io

Personal portfolio of **Md Owais Athar** - Software Engineer (Full Stack, Mobile & AI) - live at **[owii-codes.github.io](https://owii-codes.github.io)**

Built with React 19 + Vite. No UI framework; one stylesheet with light/dark themes.

<p align="center">
  <a href="https://owii-codes.github.io" target="_blank" rel="noopener noreferrer">
    <img src="docs/screenshots/hero.webp" alt="Portfolio home: Hi, I'm Md Owais Athar" width="100%" />
  </a>
</p>

## Resume

<table>
  <tr>
    <td width="42%">
      <a href="https://owii-codes.github.io/resume/Md-Owais-Athar-Resume.html" target="_blank" rel="noopener noreferrer">
        <img src="docs/screenshots/resume.webp" alt="Resume of Md Owais Athar (click to open)" width="100%" />
      </a>
    </td>
    <td>
      <b>Md Owais Athar</b><br />
      Software Engineer · Full Stack, Mobile &amp; AI · 4.5+ years experience<br /><br />
      📄 <a href="https://owii-codes.github.io/resume/Md-Owais-Athar-Resume.html" target="_blank" rel="noopener noreferrer"><b>View resume</b></a> (web page, every link opens in a new tab)<br /><br />
      ⬇️ <a href="https://owii-codes.github.io/resume/Md-Owais-Athar-Resume.pdf" target="_blank" rel="noopener noreferrer"><b>Download PDF</b></a> (one page, ATS-friendly)<br /><br />
      <sub>Click the preview to open the resume. On GitHub, Ctrl+click (Cmd+click on Mac) opens it in a new tab.</sub>
    </td>
  </tr>
</table>

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/about.webp" alt="About: engineer, builder, creator" /><br /><sub><b>About</b> - quick facts and certifications</sub></td>
    <td width="50%"><img src="docs/screenshots/experience.webp" alt="Experience and education timeline" /><br /><sub><b>Experience</b> - timeline with total and relevant experience</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/projects.webp" alt="Projects: professional and personal" /><br /><sub><b>Projects</b> - professional and personal work, live links and metrics</sub></td>
    <td><img src="docs/screenshots/stack.webp" alt="Tech stack" /><br /><sub><b>Tech stack</b> - grouped by area</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/creator.webp" alt="Tech content: YouTube Shorts and Instagram Reels" /><br /><sub><b>Creator</b> - YouTube Shorts, Instagram Reels and Naukri articles</sub></td>
    <td><img src="docs/screenshots/contact.webp" alt="Contact form" /><br /><sub><b>Contact</b> - email form, WhatsApp and phone</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/hero-light.webp" alt="Light theme" /><br /><sub><b>Light theme</b> - dark is the default</sub></td>
    <td align="center"><img src="docs/screenshots/mobile.webp" alt="Mobile view" width="46%" /><br /><sub><b>Mobile</b> - fully responsive</sub></td>
  </tr>
</table>

## Run locally

```bash
npm install
npm run dev        # http://localhost:4000
```

## Update content (no component changes needed)

| What | File |
| --- | --- |
| Name, roles, years of experience, links, stats, about text, certifications | `src/data/profile.js` |
| Jobs & education timeline | `src/data/experience.js` |
| Projects (professional, personal, earlier work) | `src/data/projects.js` |
| Tech stack | `src/data/stack.js` |
| Resume | edit `resume/resume.html`, then run `node resume/build.mjs` (writes `public/resume/Md-Owais-Athar-Resume.pdf` and `.html`). Older versions are on the `resume_version` branch |
| Project screenshots | add to `public/projects/` and set `image: "/projects/<file>"` |
| README screenshots | `docs/screenshots/` (not deployed with the site) |

## Deploy

Work happens on the `fixes` branch, is merged into `master`, then published. GitHub Pages serves the `gh-pages` branch.

```bash
npm run deploy     # builds to dist/ and publishes it to gh-pages
```
