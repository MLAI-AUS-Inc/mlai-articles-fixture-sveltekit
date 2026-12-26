<script>
	import { resolve } from '$app/paths';

	let { data } = $props();
</script>

<svelte:head>
	<title>Blog | MLAI framework sandbox</title>
</svelte:head>

<h1>Blog</h1>
{#each data.articles as post}
	{@const href = resolve('/blog/[slug]/', { slug: post.slug })}
	<article>
		{#if post.main}
			<img src={href + post.main.url} alt={post.main.alt} width={post.main.width} height={post.main.height} />
		{/if}
		<div>
			<h2><a {href}>{post.title}</a></h2>
			<time datetime={post.date}>{post.day}</time> · {post.author}
			<p>{post.description}</p>
		</div>
	</article>
{:else}
	<p>No articles have been published yet.</p>
{/each}

<style>
	article {
		display: flex;
		align-items: flex-start;
		gap: 1.25rem;
		padding: 1.5rem 0;
		border-top: 1px solid #ccc;
	}
	img {
		width: 32%;
	}
	h2 {
		margin-top: 0;
	}
	p {
		margin: 0.5rem 0 0;
	}
	@media (max-width: 36rem) {
		article {
			flex-direction: column;
		}
		img {
			width: 100%;
		}
	}
</style>
