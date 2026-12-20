import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// https://astro.build/config
export default defineConfig({
  site: 'https://kdalkafoukis.github.io',
  integrations: [mdx(), sitemap()],
  // Keep the pre-Astro 7 whitespace handling, so text followed by a link on the
  // next line (e.g. "Thesis:" + link) keeps the space between them.
  compressHTML: true,
  markdown: {
    // Astro 7 renders Markdown with Sätteri by default. Use the unified
    // (remark/rehype) pipeline so the math plugins keep working:
    // they render LaTeX in blog posts, $inline$ and $$display$$.
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    // Code-block colours. github-dark-default keeps comments readable
    // (about 6:1 contrast); the default github-dark is only 3:1.
    shikiConfig: { theme: 'github-dark-default' },
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Vite 8 can drop vendor prefixes (e.g. -webkit-backdrop-filter for the
      // mobile header) unless older browsers are listed as targets.
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
