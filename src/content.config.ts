import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Case studies
 * Each lives in its own folder: src/content/projects/<slug>/index.md
 * Put images next to the markdown file and reference them relatively.
 */
const projects = defineCollection({
	loader: glob({ pattern: '**/index.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			date: z.coerce.date(),

			/** Broad type of work — used for filtering on /work */
			tags: z.array(z.string()).min(1),
			/** Research methods used — shown in metadata and counted on the home page */
			methods: z.array(z.string()).default([]),

			role: z.string().optional(),
			team: z.string().optional(),
			timeline: z.string().optional(),
			tools: z.array(z.string()).default([]),
			/** External references: repo, report PDF, Figma file, talk… */
			links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),

			cover: image(),
			coverAlt: z.string(),
			coverCaption: z.string().optional(),

			/**
			 * Detail-page layout:
			 *  - case-study: narrative with sidebar table of contents
			 *  - report:     same, with numbered sections (1, 1.1 …) like a paper
			 *  - artifacts:  research artifacts grid first, short write-up after
			 */
			layout: z.enum(['case-study', 'report', 'artifacts']).default('case-study'),

			/** 3–5 one-line key findings / TL;DR */
			tldr: z.array(z.string()).default([]),

			/** Measured outcomes */
			metrics: z.array(z.object({ value: z.string(), label: z.string(), note: z.string().optional() })).default([]),

			/** Figures rendered as a grid. size controls the column span. */
			gallery: z
				.array(
					z.object({
						src: image(),
						alt: z.string(),
						caption: z.string().optional(),
						size: z.enum(['full', 'half']).default('full'),
					}),
				)
				.default([]),

			/** Self-hosted video (path in /public) or an embeddable URL (YouTube, Vimeo, Figma) */
			video: z.string().optional(),
			embed: z.object({ url: z.string().url(), title: z.string(), ratio: z.string().default('16 / 9') }).optional(),

			featured: z.boolean().default(false),
			draft: z.boolean().default(false),
		}),
});

export const collections = { projects };
