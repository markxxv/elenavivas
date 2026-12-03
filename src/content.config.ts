import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.object({ es: z.string(), en: z.string() });

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: text,
      alt: text,
      category: z.enum(['flores', 'cactus', 'paisajes', 'fauna', 'frutos']),
      tags: z.array(z.string()),
      image: image(),
      ref: z.string(),
      year: z.number().optional(),
      size: z.string().optional(), // e.g. "30 × 40 cm"
      featured: z.boolean().default(false),
    }),
});

export const collections = { works };
