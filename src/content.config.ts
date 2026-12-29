import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const l10n = z.object({ es: z.string(), en: z.string(), ja: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: l10n,
    stack: z.array(z.string()),
    image: z.string(),
    url: z.string().url().optional(),
    repo: z.string().url().optional(),
    npm: z.string().url().optional(),
    order: z.number().default(99),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    role: l10n,
    from: z.string(),
    to: z.string().nullable(),
    stack: z.array(z.string()).default([]),
    summary: l10n,
  }),
});

export const collections = { projects, experience };
