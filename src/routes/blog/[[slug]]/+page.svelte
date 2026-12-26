<script>
	import { resolve } from '$app/paths';

	let { data } = $props();
	let post = $derived(data.article);
	const dates = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });
</script>

<svelte:head>
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<title>{post ? post.seoTitle : 'Blog | MLAI framework sandbox'}</title>
	{#if post}
		<meta name="description" content={post.description} />
		<link rel="canonical" href={data.canonical} />
		<meta property="og:type" content="article" />
		<meta property="og:url" content={data.canonical} />
		<meta property="og:title" content={post.title} />
		<meta property="og:description" content={post.description} />
		{#if post.image}
			<meta property="og:image" content={data.imageUrl} />
			<meta property="og:image:alt" content={post.image.alt} />
		{/if}
	{/if}
</svelte:head>

{#snippet date(day)}
	<time datetime={day}>{dates.format(new Date(day))}</time>
{/snippet}

<main>
	<nav>
		<a href={resolve('/')}>Home</a>
		{#if post} / <a href={resolve('/blog/')}>Blog</a>{/if}
	</nav>

	{#if post}
		<article>
			<h1>{post.title}</h1>
			<p>{post.description}</p>
			<div class="byline">
				{#if post.author.picture}
					<img src={post.author.picture} width="48" height="48" alt="" />
				{/if}
				<div>
					{#if post.author.link}
						<a href={post.author.link}>{post.author.name}</a>
					{:else}
						{post.author.name}
					{/if}
					{#if post.author.role} · {post.author.role}{/if}
					<div>
						{@render date(post.date)}
						{#if post.updated} · Updated {@render date(post.updated)}{/if}
					</div>
				</div>
			</div>
			{#if post.image}
				<figure>
					<img src={post.image.url} alt={post.image.alt} width={post.image.width} height={post.image.height} />
					{#if post.image.caption}<figcaption>{post.image.caption}</figcaption>{/if}
				</figure>
			{/if}
			<div class="body">{@html post.html}</div>
			{#if post.author.bio || post.topics.length}
				<footer>
					{#if post.author.bio}<p>{post.author.bio}</p>{/if}
					{#if post.topics.length}<p>Topics: {post.topics.join(', ')}</p>{/if}
				</footer>
			{/if}
		</article>
	{:else}
		<h1>Blog</h1>
		{#each data.articles as item}
			<article class="summary">
				<h2><a href={resolve(`/blog/${item.slug}/`)}>{item.title}</a></h2>
				<div class="credit">{item.author} · {@render date(item.date)}</div>
				<p>{item.description}</p>
			</article>
		{:else}
			<p>No articles have been published yet.</p>
		{/each}
	{/if}
</main>

<style>
	main {
		max-width: 42rem;
		margin: 1.5rem auto 4rem;
		padding: 0 0.75rem;
		line-height: 1.55;
		overflow-wrap: anywhere;
	}

	h1, h2, .body :global(:is(h2, h3, h4)) { line-height: 1.2; }
	.summary, footer { border-top: 1px solid #ccc; padding-bottom: 0.5rem; }
	.summary h2 { margin-bottom: 0.5rem; }
	.byline, .credit, footer, figcaption { color: #444; }
	.byline { display: flex; align-items: center; gap: 0.75rem; }
	.byline img { border-radius: 50%; object-fit: cover; }
	figure { margin: 1.5rem 0; }
	figure img, .body :global(img) { display: block; max-width: 100%; height: auto; }
	figcaption { margin-top: 0.5rem; font-style: italic; }
	.body { font-size: 1.125rem; }
	.body :global(h2) { margin-top: 1.5em; }
	.body :global(blockquote) { border-left: 3px solid #bbb; margin-inline: 0; padding-left: 1em; }
	.body :global(pre), .body :global(table) { display: block; overflow-x: auto; }
	.body :global(pre) { background: #f5f5f5; padding: 1em; white-space: pre-wrap; font-size: 1rem; }
	.body :global(table) { border-collapse: collapse; text-align: left; overflow-wrap: normal; }
	.body :global(:is(th, td)) { border: 1px solid #ccc; padding: 0.4em 0.65em; }
	@media (max-width: 30rem) {
		.body :global(table) { font-size: 1rem; }
		.body :global(:is(th, td)) { padding: 0.35em; }
	}
</style>
