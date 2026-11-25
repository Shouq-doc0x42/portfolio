# Shouq Althubaiti — DFIR & AI Security Portfolio

A single-page portfolio built with **HTML5, CSS3 and vanilla JavaScript** (no frameworks, no build step).
It uses the original files in this folder — CV, project pages and screenshots, certificates and honor photos — directly from where they already are.

## Run it

**Option 1 — just open it:** double-click `index.html`. Everything works from the file system.

**Option 2 — local server (recommended, closest to hosting):**

```bash
cd Shouq-portifolio
python -m http.server 8000
# open http://localhost:8000
```

## Folder structure

```
Shouq-portifolio/
├── index.html                  ← the portfolio page
├── css/
│   ├── style.css               ← tokens, layout, components
│   ├── animations.css          ← keyframes, scroll reveal, reduced-motion
│   └── responsive.css          ← breakpoints (1280 / 1024 / 920 / 720 / 420)
├── js/
│   ├── data.js                 ← ALL content (English): projects, certificates, honors, tools, timeline
│   ├── data.ar.js              ← Arabic version of that content (same order / project ids)
│   ├── i18n.js                 ← English/Arabic switch, light/dark switch, Arabic UI text
│   ├── main.js                 ← nav, scroll progress, back-to-top, cursor, magnetic buttons
│   ├── animations.js           ← neural network canvas, hex column, text, counters, reveals
│   ├── projects.js             ← featured spotlight, evidence cards, filters, project modal
│   └── interactions.js         ← certificates, honors, timeline, lightbox (zoom / keys / swipe)
├── assets/
│   ├── screens/                ← screenshots captured from the project HTML pages
│   │                              (HUDHUD presentation, X-ray docs, Noriben Visualizer)
│   └── certs/                  ← first-page previews of the PDF certificates
├── Shouq Althubaiti CV - DFIR.pdf   ← used by the "Download CV" buttons
├── project/  certificates/  honor/  volunteer/   ← your original files (unchanged)
```

Original files were not moved, renamed or edited.

## Update content

Everything you will want to change lives in **`js-data.js`**:

- **Add a project:** copy one object in `projects`, change `id`, `title`, `category`, `cover`, `images`, etc.
  Set `featured: true` on the project you want in the large spotlight (the first featured one is used).
  Categories: `dfir`, `ai-security`, `soc`, `malware`, `threat-intel`, `training`.
  Leave `cover: null` and set `placeholder: "intel"` or `"chain"` if there is no screenshot — the card then shows labelled category art, not a fake screenshot.
- **Add a certificate:** add an object to `certificates` with `img` (image or PDF preview), optional `file` (original PDF) and `verify` (verification URL).
  To make a preview for a new PDF certificate: `pdftoppm -jpeg -r 110 -f 1 -l 1 -singlefile your.pdf assets/certs/NAME`.
- **Add an honor:** add an object to `honors`. Layout size is automatic; set `layout: "honor--wide"` or `"honor--tall"` to override.
- **Timeline:** edit `timeline` (`type` is `edu`, `work`, `train` or `cert`).

File paths with spaces or Arabic characters are fine — they are encoded automatically.

## Language and theme

- The **عربي / English** button switches the whole page, including right-to-left layout.
  Static page text: Arabic strings are in `js-i18n.js` (the `AR` list); English stays in `index.html`.
  Content (projects, certificates…): Arabic is in `js-data.ar.js`. Anything missing there shows in English.
- The sun/moon button switches light and dark mode. The first visit follows the device setting.
- Both choices are remembered in the visitor's browser.
- When you add a project or certificate in `data.js`, add its Arabic text in `data.ar.js` too.

## Deploy (GitHub Pages)

1. Create a repository and upload the contents of this folder (keep the structure).
2. Settings → Pages → Deploy from branch → `main` / root.
3. Optional: remove files you don't want public before pushing.

The page needs no server code, so any static host (GitHub Pages, Netlify, Cloudflare Pages) works.

## Notes

- Animations respect the operating system's **reduced-motion** setting; canvases pause when off-screen.
- The custom cursor and magnetic buttons only turn on for mouse/trackpad users.
- Fonts load from Google Fonts; offline, the page falls back to system fonts.
- Deep link to a project: `index.html#project-hudhud` (ids are in `data.js`).
- The footer hash is a real SHA-256 of the page text, computed in the visitor's browser.
