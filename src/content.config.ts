import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Typed content collections.
 *
 * Draft rule: entries with `draft: true` are filtered out everywhere —
 * index pages, article routes (getStaticPaths), RSS and the sitemap —
 * so a draft can never publish by accident. Publishing is a deliberate
 * front-matter change reviewed in a pull request.
 */

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    pillar: z.enum([
      'bian',
      'architecture-decisions',
      'ai-engineering',
      'build-in-public',
    ]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
    featured: z.boolean().default(false),
    diagramAlt: z.string().optional(),
    linkedinUrl: z.url().optional(),
    youtubeUrl: z.url().optional(),
  }),
});

const bian = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/bian' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    part: z.number().int().positive(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    draft: z.boolean().default(true),
    diagramAlt: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(240),
    status: z.enum(['active', 'experimental', 'archived']),
    startedAt: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
    featured: z.boolean().default(false),
    repoUrl: z.url().optional(),
    demoUrl: z.url().optional(),
    diagramAlt: z.string().optional(),
  }),
});

export const collections = { writing, bian, projects };
