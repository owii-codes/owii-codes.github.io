# owii-codes.github.io

Personal portfolio of **Md Owais Athar** - live at https://owii-codes.github.io

Built with React 19 + Vite. No UI framework; one stylesheet with light/dark themes.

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

## Deploy

GitHub Pages serves the `gh-pages` branch.

```bash
npm run deploy     # builds to dist/ and publishes it to gh-pages
```
