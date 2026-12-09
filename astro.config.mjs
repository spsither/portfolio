// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({

	site: 'https://spsither.github.io',
  	base: '/',
	markdown: {
		// Near-monochrome syntax highlighting that follows light/dark mode
		shikiConfig: {
			themes: { light: 'min-light', dark: 'min-dark' },
		},
	},
});
