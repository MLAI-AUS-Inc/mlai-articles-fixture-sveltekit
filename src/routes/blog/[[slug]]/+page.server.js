import { error } from '@sveltejs/kit';

export const trailingSlash = 'always';

const articles = Object.values(import.meta.glob('/src/articles/*.json', {
	eager: true,
	import: 'default'
})).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

export function load({ params }) {
	if (!params.slug) {
		return {
			posts: articles.map(({ slug, title, date, description }) => ({ slug, title, date, description }))
		};
	}

	const article = articles.find(post => post.slug === params.slug);
	if (!article) error(404, 'Article not found');
	return { article };
}
