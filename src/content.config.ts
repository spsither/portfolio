import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projects collection
 * Each project lives in its own folder: src/content/projects/<slug>/index.md
 * Put the project's images next to the markdown file and reference them relatively.
 */
const projects = defineCollection({
	loader: glob({ pattern: '**/index.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			date: z.coerce.date(),
			/** Discipline tags — used for filtering on /work */
			disciplines: z.array(z.enum(['UI/UX', 'Branding', 'Graphic Design', 'Design Systems', 'Motion', 'Illustration'])),
			client: z.string().optional(),
			role: z.string().optional(),
			timeline: z.string().optional(),
			tools: z.array(z.string()).default([]),

			cover: image(),
			coverAlt: z.string(),
			/** Per-project accent colour, applied to the case study page */
			accent: z.string().default('#ff4d1f'),

			/**
			 * Layout of the detail page:
			 *  - case-study: narrative-first, metrics + body + gallery
			 *  - showcase:   visual-first, large hero, palette + gallery before text
			 *  - gallery:    image-led grid with minimal copy (posters, illustration)
			 */
			layout: z.enum(['case-study', 'showcase', 'gallery']).default('case-study'),

			/** Key outcomes, shown as large numerals */
			metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),

			/** Brand colour swatches */
			palette: z.array(z.object({ name: z.string(), hex: z.string() })).default([]),

			/** Images rendered as a grid. size controls the column span. */
			gallery: z
				.array(
					z.object({
						src: image(),
						alt: z.string(),
						caption: z.string().optional(),
						size: z.enum(['full', 'half', 'third']).default('full'),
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
