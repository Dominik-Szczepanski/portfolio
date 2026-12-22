import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    routeSlug: z.string(),
    locale: z.enum(['pl', 'en']).default('pl'),
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    year: z.string(),
    role: z.string(),
    status: z.enum(['active', 'shipped', 'in-progress']),
    statusLabel: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    repoUrl: z.url().optional(),
    liveUrl: z.url().optional(),
  }),
});

export const collections = { projects };
