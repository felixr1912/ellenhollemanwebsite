<script>
	import ArtworkCard from '$lib/components/ArtworkCard.svelte';
	import ArtworkIndexList from '$lib/components/ArtworkIndexList.svelte';
	import SEO from '$lib/components/SEO.svelte';

	let { data } = $props();

	let activeCategory = $state('all');
	let activeAvailability = $state('all');
	let viewMode = $state('gallery');
	let viewportWidth = $state(1200);

	const categories = [
		{ slug: 'all', title: 'All', marker: null },
		{ slug: 'paintings', title: 'Paintings', marker: 'var(--cat-paintings)' },
		{ slug: 'mixed-media', title: 'Mixed Media', marker: 'var(--cat-mixed-media)' },
		{ slug: 'murals', title: 'Murals', marker: 'var(--cat-murals)' },
		{ slug: 'portraits', title: 'Portraits', marker: 'var(--cat-portraits)' }
	];

	const availabilities = [
		{ slug: 'all', title: 'All Works' },
		{ slug: 'available', title: 'Available' },
		{ slug: 'private', title: 'Private Collection' }
	];

	function getCategoryCount(slug) {
		if (slug === 'all') return data.artworks.length;
		return data.artworks.filter((a) => a.category === slug).length;
	}

	function getAvailabilityCount(slug) {
		if (slug === 'all') return data.artworks.length;
		if (slug === 'available') return data.artworks.filter((a) => a.availability === 'available').length;
		if (slug === 'private') return data.artworks.filter((a) => a.availability === 'private_collection').length;
		return 0;
	}

	let filteredArtworks = $derived.by(() => {
		let result = data.artworks;
		if (activeCategory !== 'all') {
			result = result.filter((a) => a.category === activeCategory);
		}
		if (activeAvailability === 'available') {
			result = result.filter((a) => a.availability === 'available');
		} else if (activeAvailability === 'private') {
			result = result.filter((a) => a.availability === 'private_collection');
		}
		return result;
	});

	let columnCount = $derived.by(() => {
		if (viewportWidth <= 600) return 1;
		if (viewportWidth <= 900 || activeCategory === 'murals') return 2;
		return 3;
	});

	let columns = $derived.by(() => {
		const cols = Array.from({ length: columnCount }, () => []);
		filteredArtworks.forEach((item, i) => cols[i % columnCount].push(item));
		return cols;
	});

	function updateColumns() {
		if (typeof window === 'undefined') return;
		viewportWidth = window.innerWidth;
	}

	$effect(() => {
		updateColumns();
	});
</script>

<svelte:window onresize={updateColumns} />

<svelte:head>
	<title>{data.pageTitles.portfolio} — {data.siteName}</title>
</svelte:head>

<SEO
	title="{data.pageTitles.portfolio} — {data.siteName}"
	description="Explore the portfolio of Ellen Holleman — paintings, mixed media, portraits, and murals by a Dutch visual artist."
/>

<div class="container">
	<section class="portfolio-section">
		<div class="page-header">
			<div>
				<h1 class="page-title">{data.pageTitles.portfolio}</h1>
				<p class="page-subtitle">Paintings, mixed media, murals, and portraits</p>
			</div>

			<div class="view-toggle" role="group" aria-label="Display mode">
				<button
					type="button"
					class="view-toggle-btn"
					class:active={viewMode === 'gallery'}
					onclick={() => (viewMode = 'gallery')}
					aria-pressed={viewMode === 'gallery'}
				>
					Gallery
				</button>
				<button
					type="button"
					class="view-toggle-btn"
					class:active={viewMode === 'index'}
					onclick={() => (viewMode = 'index')}
					aria-pressed={viewMode === 'index'}
				>
					Index
				</button>
			</div>
		</div>

		<!-- Hairline Filter Bar -->
		<div class="filters-bar">
			<div class="filter-group">
				<span class="filter-label mono-label">Medium</span>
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
			</div>

			<div class="filter-group">
				<span class="filter-label mono-label">Status</span>
				<div class="filter-pills">
					{#each availabilities as avail}
						<button
							class="m3-chip"
							class:active={activeAvailability === avail.slug}
							onclick={() => (activeAvailability = avail.slug)}
						>
							<span>{avail.title}</span>
							{#if getAvailabilityCount(avail.slug) > 0}
								<span class="chip-count">{getAvailabilityCount(avail.slug)}</span>
							{/if}
						</button>
					{/each}
				</div>
			</div>
		</div>

		<!-- Artwork Grid / Index -->
		{#if filteredArtworks.length > 0}
			{#if viewMode === 'gallery'}
				<div
					class="masonry"
					class:is-3col={columnCount === 3}
					class:is-2col={columnCount === 2}
					class:is-1col={columnCount === 1}
				>
					{#each columns as col}
						<div class="masonry-col">
							{#each col as artwork (artwork.id || artwork.slug)}
								<ArtworkCard {artwork} />
							{/each}
						</div>
					{/each}
				</div>
			{:else}
				<ArtworkIndexList artworks={filteredArtworks} />
			{/if}
		{:else}
			<p class="empty-state">No artworks match the selected filters.</p>
		{/if}
	</section>
</div>

<style>
	.portfolio-section {
		padding: var(--space-3xl) 0 var(--space-4xl);
	}

	.page-header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--space-lg);
		flex-wrap: wrap;
		padding-bottom: var(--space-xl);
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.page-title {
		font-size: var(--step-5);
		margin-bottom: var(--space-xs);
	}

	.page-subtitle {
		font-size: var(--step-0);
		color: var(--md-on-surface-variant);
		margin: 0;
	}

	.filters-bar {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--space-md) var(--space-2xl);
		padding: var(--space-md) 0;
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.filter-group {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-sm) var(--space-lg);
	}

	.filter-label {
		font-size: 0.68rem;
		color: var(--md-outline);
	}

	.filter-pills {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm) var(--space-lg);
	}

	.chip-count {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--md-outline);
		font-variant-numeric: tabular-nums;
	}

	.masonry {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(1.75rem, 3vw, 3rem);
		align-items: start;
		margin-top: var(--space-2xl);
	}

	.masonry.is-2col {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	.masonry.is-1col {
		grid-template-columns: 1fr;
	}

	.masonry-col {
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: clamp(2rem, 3.5vw, 3.25rem);
	}

	@media (min-width: 901px) {
		.masonry.is-3col .masonry-col:nth-child(2) {
			margin-top: 3rem;
		}
	}

	@media (max-width: 900px) {
		.masonry {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 640px) {
		.portfolio-section {
			padding: var(--space-2xl) 0 var(--space-3xl);
		}
	}

	@media (max-width: 600px) {
		.masonry {
			grid-template-columns: 1fr;
		}
	}

	.empty-state {
		text-align: center;
		color: var(--md-outline);
		font-size: var(--step-0);
		padding: var(--space-4xl) 0;
	}
</style>
