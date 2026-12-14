<script>
	import ArchiveCard from '$lib/components/ArchiveCard.svelte';
	import SEO from '$lib/components/SEO.svelte';

	let { data } = $props();

	let activeCategory = $state('all');

	const categories = [
		{ slug: 'all', title: 'All Articles', marker: null },
		{ slug: 'cultural-productions', title: 'Cultural Productions', marker: 'var(--cat-cultural-productions)' },
		{ slug: 'urban-activism', title: 'Urban Activism', marker: 'var(--cat-urban-activism)' },
		{ slug: 'spatial-design', title: 'Spatial Design', marker: 'var(--cat-spatial-design)' },
		{ slug: 'specials', title: 'Specials', marker: 'var(--cat-specials)' }
	];

	function getCategoryCount(slug) {
		if (slug === 'all') return data.items.length;
		return data.items.filter((i) => i.category === slug).length;
	}

	let filteredItems = $derived(
		activeCategory === 'all'
			? data.items
			: data.items.filter((i) => i.category === activeCategory)
	);
</script>

<svelte:head>
	<title>{data.pageTitles.archive} — {data.siteName}</title>
</svelte:head>

<SEO
	title="{data.pageTitles.archive} — {data.siteName}"
	description="Browse the archive of Ellen Holleman — cultural productions, urban activism, spatial design, and special projects."
/>

<div class="container">
	<section class="archive-section">
		<div class="archive-header">
			<h1 class="page-title">{data.pageTitles.archive}</h1>
			<p class="page-subtitle">Articles and writings on art, culture, and spatial design</p>
		</div>

		<!-- Hairline Category Filter Tabs -->
		<div class="filter-pills">
			{#each categories as cat}
				<button
					class="m3-chip"
					class:active={activeCategory === cat.slug}
					onclick={() => (activeCategory = cat.slug)}
				>
					{#if cat.marker}
						<span class="cat-marker" style="background-color: {cat.marker};" aria-hidden="true"></span>
					{/if}
					<span>{cat.title}</span>
					<span class="chip-count">{getCategoryCount(cat.slug)}</span>
				</button>
			{/each}
		</div>

		<!-- Archive Grid -->
		{#if filteredItems.length > 0}
			<div class="archive-grid">
				{#each filteredItems as item (item.id || item.slug)}
					<ArchiveCard {item} />
				{/each}
			</div>
		{:else}
			<p class="empty-state">No articles in this category yet.</p>
		{/if}
	</section>
</div>

<style>
	.archive-section {
		padding: var(--space-3xl) 0 var(--space-4xl);
	}

	.archive-header {
		padding-bottom: var(--space-xl);
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.page-title {
		font-size: var(--step-5);
		font-weight: 400;
		margin-bottom: var(--space-xs);
	}

	.page-subtitle {
		font-size: var(--step-0);
		color: var(--md-on-surface-variant);
	}

	.filter-pills {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm) var(--space-lg);
		padding: var(--space-md) 0;
		border-bottom: 1px solid var(--md-outline-variant);
		margin-bottom: var(--space-2xl);
	}

	.chip-count {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--md-outline);
		font-variant-numeric: tabular-nums;
	}

	.archive-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: clamp(2rem, 4vw, 3.5rem);
	}

	.empty-state {
		text-align: center;
		color: var(--md-outline);
		font-size: var(--step-0);
		padding: var(--space-4xl) 0;
	}

	@media (max-width: 768px) {
		.archive-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.archive-section {
			padding: var(--space-2xl) 0 var(--space-3xl);
		}
	}
</style>
