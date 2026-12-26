import { error } from '@sveltejs/kit';
import { articles } from '../../../lib/server/articles';

export function load({ params, url }) {
	const post = articles.find((article) => article.slug === params.slug);
	if (!post) error(404, 'Article not found');

	const canonical = new URL(url.pathname, url.origin);
	return {
		post,
		canonical: canonical.href,
		image: post.main ? new URL(post.main.url, canonical).href : null
	};
}
