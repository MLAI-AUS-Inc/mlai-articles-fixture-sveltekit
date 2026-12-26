<script>
	let { data } = $props();
	let post = $derived(data.post);
	let author = $derived(post.author);
</script>

<svelte:head>
	<title>{post.seo_title || post.title}</title>
	<meta name="description" content={post.description} />
	<link rel="canonical" href={data.canonical} />
	<meta property="og:url" content={data.canonical} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={post.title} />
	<meta property="og:description" content={post.description} />
	{#if post.main}
		<meta property="og:image" content={data.image} />
		<meta property="og:image:alt" content={post.main.alt} />
	{/if}
</svelte:head>

<article>
	<header>
		<h1>{post.title}</h1>
		<p class="summary">{post.description}</p>
		<div class="byline">
			{#if author.picture}
				<img src={author.picture} alt={author.name} width="52" height="52" />
			{/if}
			<div>
				By
				{#if author.link}
					<a href={author.link}>{author.name}</a>
				{:else}
					{author.name}
				{/if}
				{#if author.role} · {author.role}{/if}
				<br />
				<time datetime={post.date}>{post.day}</time>
				{#if post.updated}
					· Updated <time datetime={post.updated}>{post.updatedDay}</time>
				{/if}
			</div>
		</div>
		{#if author.bio}<p>{author.bio}</p>{/if}
		{#if post.topics.length}<p>{post.topics.join(' · ')}</p>{/if}
	</header>
	{#if post.main}
		<figure>
			<img src={post.main.url} alt={post.main.alt} width={post.main.width} height={post.main.height} />
			{#if post.main.caption}<figcaption>{post.main.caption}</figcaption>{/if}
		</figure>
	{/if}
	<div class="body">{@html post.html}</div>
</article>

<style>
	header, figcaption {
		font-size: 1rem;
	}
	.summary {
		font-size: 1.25rem;
	}
	.byline {
		display: flex;
		align-items: center;
		gap: 0.8rem;
	}
	.byline img {
		border-radius: 50%;
		height: 52px;
		object-fit: cover;
	}
	figure {
		margin: 1.5rem 0;
	}
	.body :global(p:has(> img:only-child)) {
		margin-bottom: 0;
	}
	figcaption, .body :global(p:has(> img:only-child) + p:has(> em:only-child)) {
		text-align: center;
		font-size: 1rem;
		color: #444;
		margin-top: 0.4rem;
	}
	.body :global(h2) {
		margin-top: 1.5em;
	}
	.body :global(blockquote) {
		margin: 1.5em 0;
		border-left: 3px solid #bbb;
		padding-left: 1em;
	}
	.body :global(table), .body :global(pre) {
		display: block;
		overflow-x: auto;
	}
	.body :global(table) {
		border-collapse: collapse;
		font-size: 1rem;
		overflow-wrap: normal;
	}
	.body :global(th), .body :global(td) {
		border: 1px solid #ccc;
		padding: 0.4em 0.5em;
		text-align: left;
	}
	.body :global(pre), .body :global(code) {
		background: #f3f3f3;
	}
	.body :global(pre) {
		padding: 1rem;
		white-space: pre-wrap;
	}
	.body :global(hr) {
		border: none;
		border-top: 1px solid #ccc;
		margin: 2rem 0;
	}
</style>
