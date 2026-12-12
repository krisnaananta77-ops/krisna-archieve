import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const category = z.enum(['actuarial', 'investment']);

const courses = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    code: z.string().optional(),
    category,
    status: z.enum(['planned', 'in-progress', 'completed']),
    semester: z.string().optional(),
    textbook: z
      .object({
        title: z.string(),
        author: z.string(),
        edition: z.string(),
      })
      .optional(),
    topics: z.array(z.string()).default([]),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/README.md'], base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    course: reference('courses'),
    topic: z.string(),
    updated: z.coerce.date(),
    summary: z.string().max(200),
  }),
});

const formulaSheets = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/formulaSheets' }),
  schema: z.object({
    title: z.string(),
    code: z.string().optional(),
    category,
    course: reference('courses').optional(),
    pdf: z.string(),
    cover: z.string().optional(),
    order: z.number().int().default(0),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/README.md'], base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    summary: z.string().max(200).optional(),
  }),
});

const careerTracks = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/careerTracks' }),
  schema: z.object({
    field: z.string(),
    order: z.number().int().default(0),
    why: z.string(),
    requiredSkills: z.array(z.string()),
    evidence: z.array(
      z
        .object({
          label: z.string(),
          projectRef: reference('projects').optional(),
          url: z.string().url().optional(),
        })
        .refine((e) => e.projectRef || e.url, {
          message: 'Evidence needs a projectRef or a url',
        }),
    ),
    gaps: z.array(z.string()),
    nextActions: z.array(z.string()),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: ['*.md', '!README.md'], base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    skills: z.array(z.string()),
    links: z
      .object({
        pdf: z.string().optional(),
        repo: z.string().url().optional(),
        external: z.string().url().optional(),
      })
      .default({}),
  }),
});

const profile = defineCollection({
  loader: glob({ pattern: 'profile.json', base: './src/content/profile' }),
  schema: z.object({
    name: z.string(),
    role: z.string().optional(),
    bio: z.string(),
    currentSemester: z.string(),
    featured: z
      .array(
        z.discriminatedUnion('type', [
          z.object({ type: z.literal('project'), ref: reference('projects'), note: z.string().optional() }),
          z.object({ type: z.literal('course'), ref: reference('courses'), note: z.string().optional() }),
          z.object({ type: z.literal('careerTrack'), ref: reference('careerTracks'), note: z.string().optional() }),
        ]),
      )
      .max(3)
      .default([]),
    cvUrl: z.string(),
    linkedinUrl: z.string().url().optional(),
  }),
});

export const collections = { courses, notes, formulaSheets, insights, careerTracks, projects, profile };
