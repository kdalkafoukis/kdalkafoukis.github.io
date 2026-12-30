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
- **Projects** — one Markdown file per project in `src/content/projects/`, with
  `title`, `description` and an optional `heroImage` (and `order` to change the
  listing order). Use `.mdx` instead of `.md` to put components in the page, as
  the plant watering project does with its wiring diagram
  (`src/components/WiringDiagram.astro`). Each becomes a page at `/projects/<file name>/` and a card on
  the Projects page and in "Featured projects" on the home page. Projects are not
  blog posts: they stay out of the blog list and the RSS feed. Set
  `SHOW_PROJECTS = false` in `src/config.ts` to hide them and the menu link.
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
- **Analytics** — Cloudflare Web Analytics (no cookies). Its token is
  `CLOUDFLARE_ANALYTICS_TOKEN` in `src/config.ts`, from the Cloudflare dashboard
  under **Web Analytics → Manage site**; leave it empty to turn analytics off.
  The script is added in `src/layouts/BaseLayout.astro`, only to the built site,
  so `bun run dev` visits aren't counted.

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
