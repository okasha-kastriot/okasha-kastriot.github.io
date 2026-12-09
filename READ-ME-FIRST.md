# Physics site starter

Copy these into your Astro project folder (the one that already works with `npm run dev`):

- `astro.config.mjs`  (replaces your existing one)
- the `src` folder    (merges with yours; replace `src/pages/index.astro` when asked)
- the `.github` folder (the publishing workflow; used later)

Then, in a Command Prompt inside your project folder:

    npm install @astrojs/mdx @astrojs/markdown-remark remark-math rehype-katex katex
    npm run dev

Open http://localhost:4321

## What to edit

- `src/data/site.ts`: your name, tagline, bio, links, paper, videos. Placeholders are in [square brackets].
- `src/content/writing/`: one `.mdx` (or `.md`) file per post. Copy `universality.mdx` as a template.
  LaTeX works: `$inline$` and `$$display$$`. Set `draft: true` in a post to hide it from the published site.
- `astro.config.mjs`: set `site` to `https://YOURUSERNAME.github.io`.
- `src/styles/global.css`: the colours are at the top of the file.
- `public/`: put `photo.jpg` and `cv.pdf` here, then set `photo: '/photo.jpg'` in `site.ts`.

## Where things live

- `src/layouts/Base.astro`: header, navigation, page shell
- `src/components/FieldBackground.astro`: the animated field-line background
- `src/components/IsingSim.astro`: the Ising simulation
- `src/scripts/fade.js`: the text fade on scroll
- `src/pages/`: one file per page
