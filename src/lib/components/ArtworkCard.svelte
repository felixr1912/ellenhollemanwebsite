<script>
	import { assetUrl } from '$lib/directus';
	import { reveal } from '$lib/actions/reveal';

	/**
	 * @type {{ artwork: object, showPrice?: boolean }}
	 */
	let { artwork, showPrice = false } = $props();

	let firstImage = $derived(artwork.images?.[0]?.directus_files_id);
	let imageUrl = $derived(firstImage
		? assetUrl(firstImage, { width: '600', quality: '80', format: 'webp' })
		: '');

	const markerVars = {
		'paintings': 'var(--cat-paintings)',
		'mixed-media': 'var(--cat-mixed-media)',
		'portraits': 'var(--cat-portraits)',
		'murals': 'var(--cat-murals)'
	};

	let categoryLabel = $derived(artwork.category
		? artwork.category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
		: '');

	let markerColor = $derived(markerVars[artwork.category] || 'var(--md-outline)');
	let isAvailable = $derived(artwork.availability === 'available');
	let safeSlug = $derived((artwork.slug || String(artwork.id || 'item')).replace(/[^a-zA-Z0-9_-]/g, '-'));
</script>

<a
	href="/portfolio/{artwork.category}/{artwork.slug}"
	class="artwork-card"
	use:reveal
>
	<div class="artwork-image-wrap" style="view-transition-name: artwork-{safeSlug};">
		{#if imageUrl}
			<img
				src={imageUrl}
				alt={artwork.title}
				loading="lazy"
				draggable="false"
			/>
		{/if}
	</div>

	<div class="wall-label">
		<div class="label-top">
			<h3 class="label-title">{artwork.title}</h3>
			{#if showPrice && artwork.price}
				<span class="label-price mono-label">€{artwork.price.toLocaleString()}</span>
			{:else if isAvailable}
				<span class="available-square" title="Available" aria-label="Available"></span>
			{/if}
		</div>
		<div class="label-specs mono-label">
			{#if categoryLabel}
				<span class="spec-cat">
					<span class="cat-marker" style="background-color: {markerColor};" aria-hidden="true"></span>
					{categoryLabel}
				</span>
			{/if}
			{#if artwork.dimensions}
				<span>· {artwork.dimensions}</span>
			{:else if artwork.year}
				<span>· {artwork.year}</span>
			{/if}
			{#if showPrice && artwork.materials}
				<span class="spec-materials">· {artwork.materials}</span>
			{/if}
		</div>
	</div>
</a>

<style>
	.artwork-card {
		display: block;
		text-decoration: none;
		color: inherit;
	}

	.artwork-card:hover {
		opacity: 1;
	}

	.artwork-image-wrap {
		position: relative;
		border-radius: 0;
		overflow: hidden;
		background: var(--md-surface-container-low);
		border: none;
		box-shadow:
			0 12px 30px rgba(0, 0, 0, 0.08),
			0 1px 4px rgba(0, 0, 0, 0.05);
		transition:
			transform var(--dur-base) var(--ease-gallery),
			box-shadow var(--dur-base) var(--ease-gallery);
	}

	.artwork-card:hover .artwork-image-wrap {
		transform: translateY(-3px);
		box-shadow:
			0 18px 40px rgba(0, 0, 0, 0.13),
			0 2px 6px rgba(0, 0, 0, 0.06);
	}

	.artwork-image-wrap img {
		width: 100%;
		height: auto;
		display: block;
		transition: transform var(--dur-slow) var(--ease-gallery);
	}

	.artwork-card:hover .artwork-image-wrap img {
		transform: scale(1.018);
	}

	.wall-label {
		padding: 0.78rem 0 0.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.24rem;
	}

	.label-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
	}

	.label-title {
		font-family: var(--font-display);
		font-size: var(--step-0);
		font-weight: 400;
		color: var(--md-on-surface);
		line-height: 1.25;
		transition: opacity var(--dur-fast) var(--ease-gallery);
	}

	.artwork-card:hover .label-title {
		opacity: 0.72;
	}

	.label-price {
		font-size: 0.76rem;
		color: var(--md-on-surface);
		white-space: nowrap;
	}

	.available-square {
		width: 6px;
		height: 6px;
		border-radius: 0;
		background: var(--md-on-surface);
		flex-shrink: 0;
	}

	.label-specs {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.2rem 0.45rem;
		font-size: 0.68rem;
		color: var(--md-outline);
	}

	.spec-cat {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}

	.spec-materials {
		text-transform: none;
		letter-spacing: 0.01em;
	}
</style>
