<script>
	let { post, formatDate } = $props();
	let author = $derived(post.author);
</script>

<svelte:head>
	<meta name="description" content={post.description} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={post.seoTitle} />
	<meta property="og:description" content={post.description} />
	{#if post.main}
		<meta property="og:image" content={new URL(post.main.url, 'https://mlai-aus-inc.github.io').href} />
		<meta property="og:image:alt" content={post.main.alt} />
	{/if}
</svelte:head>

<article>
	<header>
		<h1>{post.title}</h1>
		<p>{post.description}</p>
		<div class="byline">
			{#if author.picture}<img src={author.picture} alt="" width="48" height="48" />{/if}
			<div>
				By {#if author.link}<a href={author.link}>{author.name}</a>{:else}{author.name}{/if}{#if author.role}, {author.role}{/if}
				<br />
				<time datetime={post.date}>{formatDate(post.date)}</time>
				{#if post.updated} · Updated <time datetime={post.updated}>{formatDate(post.updated)}</time>{/if}
			</div>
		</div>
		{#if post.main}
			<figure>
				<img src={post.main.url} alt={post.main.alt} width={post.main.width} height={post.main.height} />
				{#if post.main.caption}<figcaption>{post.main.caption}</figcaption>{/if}
			</figure>
		{/if}
	</header>
	<div class="body">{@html post.html}</div>
	{#if author.bio}<footer><p>{author.bio}</p></footer>{/if}
</article>

<style>
	.byline { display: flex; align-items: center; gap: 0.75rem; line-height: 1.4; }
	.byline img { border-radius: 50%; object-fit: cover; }
	figure { margin: 1.5rem 0; }
	figure img, .body :global(img) { display: block; max-width: 100%; height: auto; }
	figcaption { margin-top: 0.5rem; font-style: italic; }
	.body { font-size: 1.125rem; line-height: 1.55; }
	.body :global(h2), .body :global(h3) { line-height: 1.2; margin-top: 1.5em; }
	.body :global(blockquote) { border-left: 3px solid #aaa; padding-left: 1rem; margin-inline: 0; }
	.body :global(pre), .body :global(table) { display: block; overflow-x: auto; }
	.body :global(pre) { padding: 1rem; background: #f5f5f5; font-size: 0.9rem; }
	.body :global(table) { border-collapse: collapse; }
	.body :global(th), .body :global(td) { text-align: left; padding: 0.4rem; border: 1px solid #aaa; }
	footer { margin-top: 2rem; border-top: 1px solid #aaa; }
</style>
