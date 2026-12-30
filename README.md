# Avish Jain — UI/UX Designer Portfolio

Personal editorial portfolio website for **Avish Jain**, UI/UX design student at Symbiosis Institute of Design, Nagpur. Built with React, Vite, TypeScript, Tailwind CSS, GSAP (ScrollTrigger), Lenis smooth scroll, and Lucide icons.

## Features

- **Dark Swiss-editorial visual system** (`#0B0B0B`, `#141414`, `#1B1B1B`, `#F5F5F5`, `#999999`, `#FF632B`, `#292929`)
- **Typography:** Space Grotesk (display), Instrument Serif Italic (editorial accent), Inter (body), IBM Plex Mono (metadata & specs), Caveat (Designer Mode annotations)
- **Designer Mode (Signature Feature):** Click the floating **Designer Mode** button or press **`D`** to reveal the 12-column responsive layout grid, baseline rhythm, live CSS element hover inspector, token spec drawer, handwritten design annotations, and automatic **Wireframe mode** across project mockups.
- **Interactive Pages:**
  - **Home** — Hero with cursor-reactive 3D layered project mockups, About preview with interactive tags, alternating Selected Work showcase, Contact CTA, Footer.
  - **Projects** — All 7 projects with animated category filters and **Grid View ↔ List View** (cursor-following floating preview on desktop).
  - **About & Contact** — Monochrome-to-color hover portrait, expandable capabilities accordion, software toolkit, vertical CV timeline, draggable **Beyond Design** card stack, click-to-copy email, direct links, and CV downloads.
  - **Individual Case Studies** — Dedicated URLs (`/projects/:slug`) with sticky section navigation, reading progress bar, interactive Final UI / Wireframe switcher, design system tokens, personas, flows, and learnings.
- **Direct CV Download:** Resolves via Vite `BASE_URL` so PDF downloads work reliably locally and on GitHub Pages subpaths.
- **GitHub Pages SPA Routing:** Configured via `public/404.html` and `index.html` redirect decoder so refreshing any deep route works directly.

## Local Development

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

For local root-path preview (`/` instead of `/avish-portfolio/`):

```bash
VITE_BASE_PATH=/ npm run build
```

## Updating Content

All personal copy, links, experience, tools, and beyond-design cards live in one file:

- `src/data/content.ts` — Personal info, contact details, Behance/LinkedIn/GitHub URLs, hero copy, capabilities, tools, timeline, and Beyond Design photo stack.
- `src/data/projects.ts` — All 7 projects, filters, descriptions, and case study sections.

### Updating Your Behance URL

In `src/data/content.ts`, update `CONTACT.socials.behance` with your exact Behance URL (it currently points to your Adobe Portfolio URL from your CV so there are no broken links).

### Adding a New Project

1. Add a project object to the `PROJECTS` array in `src/data/projects.ts`.
2. Add its custom visual mockup or image component in `src/components/mockups/`.
3. Set `featured: true` if it should appear on the Home page Selected Work section.

### Replacing Images

Place images in:
- `public/images/profile/` — Portrait (`avish-portrait.jpg`)
- `public/images/projects/` — Project artwork & covers
- `public/images/personal/` — Personal photos for the Beyond Design stack (then add the relative path in `ABOUT_PAGE.beyondDesign.cards` in `src/data/content.ts`)

### Replacing Your CV

Replace `public/resume/Avish-Jain-CV.pdf` with a newer PDF using the **exact same filename** (`Avish-Jain-CV.pdf`). Every Download CV button updates automatically.

### Customizing Colors & Fonts

- Colors and font families: `tailwind.config.js` and CSS variables in `src/styles/index.css`.
- Google Fonts import: `index.html`.

## Deployment (GitHub Pages)

The repository includes `.github/workflows/deploy.yml` configured for automatic deployment on push to `main`:

1. Enable **GitHub Actions** as the source under **Settings → Pages → Build and deployment**.
2. Push changes to `main`.
3. GitHub Actions runs `npm ci`, builds with `VITE_BASE_PATH=/avish-portfolio/`, and publishes `./dist` to GitHub Pages.

## Project Structure

```text
├── .github/workflows/deploy.yml
├── public/
│   ├── 404.html
│   ├── favicon.svg
│   ├── images/
│   │   ├── personal/
│   │   ├── profile/
│   │   └── projects/
│   └── resume/Avish-Jain-CV.pdf
└── src/
    ├── components/
    │   ├── designer-mode/
    │   ├── layout/
    │   ├── mockups/
    │   └── ui/
    ├── context/
    ├── data/
    ├── hooks/
    ├── pages/
    ├── styles/
    └── utils/
```
