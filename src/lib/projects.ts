import { getCollection } from 'astro:content';

/** All published projects, newest first. Drafts are visible in dev only. */
export async function getProjects() {
	const projects = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
	return projects.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
