import { existsSync, readdirSync } from 'node:fs';
import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';

export default {
	plugins: [sveltekit({
		adapter: adapter(),
		paths: {
			base: process.env.PAGES_BASE_PATH || '',
			origin: 'https://mlai-aus-inc.github.io'
		},
		prerender: {
			handleUnseenRoutes({ routes, message }) {
				// There is no slug to crawl until the first article is published.
				const dir = 'src/lib/server/articles';
				if (routes.length === 1 && routes[0] === '/blog/[slug]' &&
					(!existsSync(dir) || !readdirSync(dir).some(name => name.endsWith('.json')))) return;
				throw new Error(message);
			}
		}
	})]
};
