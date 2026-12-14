<script>
	import ArchiveCard from '$lib/components/ArchiveCard.svelte';
	import SEO from '$lib/components/SEO.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>{data.categoryTitle} — {data.pageTitles.archive} — {data.siteName}</title>
</svelte:head>

<SEO
	title="{data.categoryTitle} — {data.pageTitles.archive} — {data.siteName}"
	description="{data.categoryTitle} — archive projects by Ellen Holleman."
/>

<div class="container">
	<section class="section">
		<a href="/archive" class="m3-back-btn back-spacer">
			← Back to Archive
		</a>

		<h1 class="section-title">{data.categoryTitle}</h1>

		{#if data.items.length > 0}
			<div class="archive-grid">
				{#each data.items as item}
					<ArchiveCard {item} />
				{/each}
			</div>
		{:else}
			<p class="empty-state">No items in this category yet.</p>
		{/if}
	</section>
</div>

<style>
	.back-spacer {
		margin-bottom: var(--space-lg);
	}

	.archive-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
		gap: var(--space-xl);
	}

	.empty-state {
		text-align: center;
		color: var(--md-outline);
		padding: var(--space-4xl) 0;
	}
</style>
