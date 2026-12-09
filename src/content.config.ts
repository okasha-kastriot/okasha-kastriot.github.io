import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every file in src/content/writing becomes a post.
const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    // draft: true hides a post from the published site (it still shows while you run npm run dev)
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
