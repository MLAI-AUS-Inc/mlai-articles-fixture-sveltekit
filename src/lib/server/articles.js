const posts = import.meta.glob('./articles/*.json', { eager: true, import: 'default' });

export const articles = Object.values(posts).sort((a, b) => b.date.localeCompare(a.date));
