<script>
	import { resolve } from '$app/paths';
	import Article from './Article.svelte';

	let { data } = $props();
	const formatter = new Intl.DateTimeFormat('en-AU', { dateStyle: 'long', timeZone: 'UTC' });
	const formatDate = date => formatter.format(new Date(date));
</script>

<svelte:head>
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<title>{data.article?.seoTitle ?? 'Blog'}</title>
</svelte:head>

<nav>
	<a href={resolve('/')}>Home</a>
	{#if data.article} / <a href={resolve('/blog/[[slug]]', {}) + '/'}>Blog</a>{/if}
</nav>
<main>
	{#if data.article}
		<Article post={data.article} {formatDate} />
	{:else}
		<h1>Blog</h1>
		{#each data.posts as post}
			<article>
				<h2><a href={resolve('/blog/[[slug]]', { slug: post.slug }) + '/'}>{post.title}</a></h2>
				<time datetime={post.date}>{formatDate(post.date)}</time>
				<p>{post.description}</p>
			</article>
		{:else}
			<p>No articles yet.</p>
		{/each}
	{/if}
</main>

<style>
	main { max-width: 44rem; overflow-wrap: anywhere; }
	article { margin-bottom: 2rem; }
	h2 { margin-bottom: 0.4rem; }
</style>
