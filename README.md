# kdalkafoukis.github.io

Personal website (CV + blog) of Konstantinos Dalkafoukis, built with
[Astro](https://astro.build) and the [Astrofy](https://astrofy-template.netlify.app/)
template, hosted on GitHub Pages.

## Local development

This project uses [Bun](https://bun.sh) as its package manager and needs Node.js 22.12 or newer (required by Astro 7).

```bash
bun install      # install dependencies (generates bun.lock)
bun run dev      # start dev server at http://localhost:4321
bun run build    # production build into ./dist
bun run preview  # preview the production build locally
```

## Editing content

- **CV / home** — edit the pages in `src/pages/` (`index.astro`, `cv.astro`).
- **Projects (hidden for now)** — the page is kept as `src/pages/_projects.astro`
  (Astro doesn't build files starting with `_`). To show it again, rename it to
  `projects.astro` and set `SHOW_PROJECTS = true` in `src/config.ts`, which also
  brings back the menu link and the "Featured projects" section on the home page.
- **Personal details** — name and description live in `src/config.ts`; the
  sidebar photo is `src/assets/avatar.jpg`; nav links and social links live in
  `src/components/`.
- **Downloadable CV** — the LaTeX source is in `cv/` (`main.tex` + `resume.cls`).
  Edit `cv/main.tex`, then run `bun run cv` (needs a TeX distribution with
  `latexmk`, e.g. MacTeX). It builds into `cv/build/` (git-ignored) and copies the
  PDF to `public/cv.pdf`, which the "Download CV" button links to. Commit both
  `cv/main.tex` and `public/cv.pdf`. This public version deliberately has no
  phone number or street address.
- **Link preview and icons** — `public/social-card.jpg` (1200×630) is the image
  shown when the site is shared; `public/favicon.svg` and
  `public/apple-touch-icon.png` are the browser-tab and home-screen icons.

## Writing a blog post

Add a Markdown file under `src/content/blog/`, e.g. `src/content/blog/my-post.md`:

```markdown
---
title: "My post title"
description: "Short summary."
pubDate: "Jul 25 2026"
tags: ["life", "code"]
---

Your content here.
```

Images go in `public/images/` and are referenced as `/images/name.png` with
descriptive alt text: `![What the image shows](/images/name.png)`. Math works
with `$inline$` and `$$display$$` LaTeX.

## Deployment

Every push to `master` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes it to GitHub Pages. In the repo settings, set
**Settings → Pages → Build and deployment → Source** to **GitHub Actions** (one-time).
