<script>
	import ArtworkCard from '$lib/components/ArtworkCard.svelte';
	import ArtworkIndexList from '$lib/components/ArtworkIndexList.svelte';
	import NewsletterStrip from '$lib/components/NewsletterStrip.svelte';
	import SEO from '$lib/components/SEO.svelte';

	let { data } = $props();

	let activeCategory = $state('all');
	let viewMode = $state('gallery');
	let viewportWidth = $state(1200);

	const categories = [
		{ slug: 'all', title: 'All Available', marker: null },
		{ slug: 'paintings', title: 'Paintings', marker: 'var(--cat-paintings)' },
		{ slug: 'mixed-media', title: 'Mixed Media', marker: 'var(--cat-mixed-media)' },
		{ slug: 'portraits', title: 'Portraits', marker: 'var(--cat-portraits)' }
	];

	function getCategoryCount(slug) {
		if (slug === 'all') return data.artworks.length;
		return data.artworks.filter((a) => a.category === slug).length;
	}

	let filteredArtworks = $derived(
		activeCategory === 'all'
			? data.artworks
			: data.artworks.filter((a) => a.category === activeCategory)
	);

	let columnCount = $derived.by(() => {
		if (viewportWidth <= 600) return 1;
		if (viewportWidth <= 900) return 2;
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
	<title>{data.pageTitles.available} — {data.siteName}</title>
</svelte:head>

<SEO
	title="{data.pageTitles.available} — {data.siteName}"
	description="Browse available artworks by Ellen Holleman — paintings, mixed media, and more, ready for purchase."
/>

<div class="container">
	<section class="available-section">
		<div class="available-header">
			<div>
				<h1 class="page-title">{data.pageTitles.available}</h1>
				<p class="page-subtitle">Original works ready for acquisition directly from the studio</p>
			</div>

			<span class="mono-label available-count">
				{filteredArtworks.length} {filteredArtworks.length === 1 ? 'Work' : 'Works'} Available
			</span>
		</div>

		{#if data.artworks.length > 0}
			<div class="controls-bar">
				<div class="filter-pills">
					{#each categories as cat}
						{@const count = getCategoryCount(cat.slug)}
						{#if cat.slug === 'all' || count > 0}
							<button
								class="m3-chip"
								class:active={activeCategory === cat.slug}
								onclick={() => (activeCategory = cat.slug)}
							>
								{#if cat.marker}
									<span class="cat-marker" style="background-color: {cat.marker};" aria-hidden="true"></span>
								{/if}
								<span>{cat.title}</span>
								<span class="chip-count">{count}</span>
							</button>
						{/if}
					{/each}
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
		{/if}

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
								<ArtworkCard {artwork} showPrice={true} />
							{/each}
						</div>
					{/each}
				</div>
			{:else}
				<ArtworkIndexList artworks={filteredArtworks} showPrice={true} />
			{/if}
		{:else}
			<p class="empty-state">
				No works currently available in this category. Please check back or <a href="/contact">get in touch</a> for commissions and studio visits.
			</p>
		{/if}

		<div class="collector-banner">
			<div class="banner-copy">
				<span class="mono-label banner-kicker">Private Viewing &amp; Commissions</span>
				<h2>Looking for a specific size or wanting to view a piece in person?</h2>
				<p>Studio visits in Zaltbommel and framed delivery across Europe can be arranged directly.</p>
			</div>
			<a href="/contact" class="btn btn-primary banner-cta">
				Arrange a Studio Inquiry
			</a>
		</div>

		<NewsletterStrip
			heading="Early access to new works"
			copy="Be notified first when new original paintings and mixed-media pieces leave the studio."
		/>
	</section>
</div>

<style>
	.available-section {
		padding: var(--space-3xl) 0 var(--space-4xl);
	}

	.available-header {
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
	}

	.available-count {
		color: var(--md-outline);
		font-size: 0.72rem;
	}

	.controls-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-md);
		flex-wrap: wrap;
		padding: var(--space-md) 0;
		border-bottom: 1px solid var(--md-outline-variant);
		margin-bottom: var(--space-2xl);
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

	@media (max-width: 600px) {
		.masonry {
			grid-template-columns: 1fr;
		}
	}

	.empty-state {
		text-align: center;
		color: var(--md-on-surface-variant);
		font-size: var(--step-0);
		padding: var(--space-4xl) 0;
	}

	.empty-state a {
		color: var(--md-on-surface);
		text-decoration: underline;
	}

	.collector-banner {
		margin-top: var(--space-4xl);
		padding: var(--space-2xl) 0 0;
		border-top: 1px solid var(--md-outline-variant);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-xl);
		flex-wrap: wrap;
	}

	.banner-copy {
		max-width: 58ch;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.banner-kicker {
		color: var(--md-outline);
	}

	.banner-copy h2 {
		font-family: var(--font-display);
		font-size: var(--step-2);
		font-weight: 400;
		color: var(--md-on-surface);
	}

	.banner-copy p {
		font-size: var(--step--1);
		color: var(--md-on-surface-variant);
	}

	.banner-cta {
		flex-shrink: 0;
	}

	@media (max-width: 640px) {
		.available-section {
			padding: var(--space-2xl) 0 var(--space-3xl);
		}

		.collector-banner {
			margin-top: var(--space-3xl);
		}

		.banner-cta {
			width: 100%;
		}
	}
</style>
