<script>
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	let { children } = $props();
</script>

<svelte:head>
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</svelte:head>

<main>
	<nav aria-label="Breadcrumb">
		<a href={resolve('/')} data-sveltekit-reload>MLAI framework sandbox</a>
		{#if page.params.slug}
			/ <a href={resolve('/blog/')}>Blog</a>
		{/if}
	</nav>
	{@render children()}
</main>

<style>
	main {
		max-width: 44rem;
		margin: 1.5rem auto 4rem;
		padding: 0 1rem;
		font-size: 1.125rem;
		line-height: 1.55;
		overflow-wrap: anywhere;
	}
	nav {
		font-size: 1rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid #ccc;
	}
	main :global(:is(h1, h2, h3, h4)) {
		line-height: 1.15;
		margin-bottom: 0.5em;
	}
	main :global(img) {
		display: block;
		max-width: 100%;
		height: auto;
	}
</style>
