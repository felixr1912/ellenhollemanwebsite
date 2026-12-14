<script>
	import ArtworkCard from '$lib/components/ArtworkCard.svelte';
	import SEO from '$lib/components/SEO.svelte';

	let { data } = $props();

	let viewportWidth = $state(1200);

	let columnCount = $derived.by(() => {
		if (viewportWidth <= 600) return 1;
		if (viewportWidth <= 900 || data.category === 'murals') return 2;
		return 3;
	});

	let columns = $derived.by(() => {
		const cols = Array.from({ length: columnCount }, () => []);
		data.artworks.forEach((item, i) => cols[i % columnCount].push(item));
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
	<title>{data.categoryTitle} — {data.pageTitles.portfolio} — {data.siteName}</title>
</svelte:head>

<SEO
	title="{data.categoryTitle} — {data.pageTitles.portfolio} — {data.siteName}"
	description="{data.categoryTitle} artworks by Ellen Holleman — explore the collection."
/>

<div class="container">
	<section class="section">
		<a href="/portfolio" class="m3-back-btn back-spacer">
			← Back to Portfolio
		</a>

		<h1 class="section-title">{data.categoryTitle}</h1>

		{#if data.artworks.length > 0}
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
			<p class="empty-state">No artworks in this category yet.</p>
		{/if}
	</section>
</div>

<style>
	.back-spacer {
		margin-bottom: var(--space-lg);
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
		color: var(--md-outline);
		font-size: var(--step-1);
		padding: var(--space-4xl) 0;
	}
</style>
