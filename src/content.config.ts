import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cities = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/cities' }),
  schema: z.object({
    title: z.string(),
    country: z.string(),
    memberSince: z.string().optional(),
    heroImage: z.string().optional(),
    coordinates: z.string().optional(),
    website: z.string().url().optional(),
  }),
});

const summits = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/summits' }),
  schema: z.object({
    title: z.string(),
    year: z.string(),
    location: z.string().optional(),
    country: z.string().optional(),
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
  }),
});

const newsletters = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/newsletters' }),
  schema: z.object({
    title: z.string(),
    publishDate: z.coerce.date(),
    issue: z.string().optional(),
    coverImage: z.string().optional(),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    publishDate: z.coerce.date(),
    country: z.string().optional(),
    heroImage: z.string().optional(),
    excerpt: z.string().optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
  }),
});

export const collections = { cities, summits, newsletters, news, pages };
