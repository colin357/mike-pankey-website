import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(65),
      h1: z.string(),
      nav: z.string(),
      description: z.string().min(70).max(165),
      // Quote any value containing ' #': YAML treats it as a comment and cuts the text short.
      answer: z.string().min(150).regex(/[.?]$/, 'must end as a full sentence (unquoted # in YAML?)'),
      updated: z.string(),
      order: z.number().default(50),
      kind: z.enum(['service', 'article', 'area']).default('article'),
      reverse: z.boolean().default(false),
      tool: z.enum(['both-sides', 'payment']).optional(),
      image: image().optional(),
      alt: z.string().optional(),
      faqs: z.array(z.object({ q: z.string().endsWith('?'), a: z.string().regex(/[.]$/) })).default([]),
      sources: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      related: z.array(z.string()).default([]),
    }),
});
export const collections = { docs };
