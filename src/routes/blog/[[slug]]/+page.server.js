import { error } from '@sveltejs/kit';

export const trailingSlash = 'always';
export const csr = false;

const articles = Object.values(import.meta.glob('/src/articles/*.json', {
	eager: true,
	import: 'default'
})).sort((a, b) => b.date.localeCompare(a.date));

export function load({ params, url }) {
	if (!params.slug) {
		return {
			articles: articles.map(({ slug, title, description, date, author }) =>
				({ slug, title, description, date, author: author.name }))
		};
	}

	const article = articles.find(post => post.slug === params.slug);
	if (!article) error(404, 'Article not found');

	const canonical = new URL(url.pathname, 'https://mlai-aus-inc.github.io');
	return {
		article,
		canonical: canonical.href,
		imageUrl: article.image && new URL(article.image.url, canonical).href
	};
}
