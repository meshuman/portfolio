import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    shortAnswer: z.string(),
    metaTitle: z.string().optional(),
    description: z.string(),
    category: z.enum(['ai', 'data', 'geospatial', 'ventures']),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    readingTime: z.number(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageCredit: z.url().optional(),
    relatedService: z.enum(['ai-training', 'data', 'geospatial', 'ideas']).default('ai-training'),
  }),
});

export const collections = { insights };
