// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Change `site` to your own address once you know it.
// If your GitHub repository is named YOURUSERNAME.github.io, this is all you need.
export default defineConfig({
  site: 'https://okasha-kastriot.github.io',
  integrations: [mdx()],
  markdown: {
    // Typeset $...$ and $$...$$ as LaTeX in every .md and .mdx file
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    // Code blocks follow the light/dark theme
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
