import { articles } from '../../lib/server/articles';

export function load() {
	return {
		articles: articles.map(({ slug, title, date, day, author, description, main }) => ({
			slug, title, date, day, author: author.name, description, main
		}))
	};
}
