<script>
	import { assetUrl } from '$lib/directus';
	import { cubicOut } from 'svelte/easing';

	/**
	 * Minimalist editorial catalog index view for artworks with sharp 0px hover previews.
	 * @type {{ artworks?: Array<object>, showPrice?: boolean }}
	 */
	let { artworks = [], showPrice = false } = $props();

	let hoveredIndex = $state(-1);

	const markerVars = {
		'paintings': 'var(--cat-paintings)',
		'mixed-media': 'var(--cat-mixed-media)',
		'portraits': 'var(--cat-portraits)',
		'murals': 'var(--cat-murals)'
	};

	function formatCategory(cat) {
		if (!cat) return '';
		return cat.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
	}

	function getMarker(cat) {
		return markerVars[cat] || 'var(--md-outline)';
	}

	/** Calm architectural fade/glide (zero rotation or bounce) */
	function imgEnter() {
		return {
			duration: 280,
			easing: cubicOut,
			css: (t) =>
				`opacity:${t};transform:translateY(-50%) translateX(${(1 - t) * 12}px);`
		};
	}

	function imgExit() {
		return {
			duration: 180,
			easing: cubicOut,
			css: (t) =>
				`opacity:${t};transform:translateY(-50%) translateX(${(1 - t) * 8}px);`
		};
	}
</script>

<ul class="index-list">
	{#each artworks as artwork, i (artwork.id || artwork.slug)}
		{@const firstImage = artwork.images?.[0]?.directus_files_id}
		{@const thumb = firstImage
			? assetUrl(firstImage, { width: '520', height: '390', fit: 'cover', quality: '80', format: 'webp' })
			: ''}
		{@const miniThumb = firstImage
			? assetUrl(firstImage, { width: '160', height: '160', fit: 'cover', quality: '75', format: 'webp' })
			: ''}
		{@const markerColor = getMarker(artwork.category)}
		{@const isAvailable = artwork.availability === 'available'}
		{@const isSold = artwork.availability === 'sold'}
		{@const isPrivate = artwork.availability === 'private_collection'}

		<li class="index-item">
			<a
				href="/portfolio/{artwork.category}/{artwork.slug}"
				class="index-link"
				onmouseenter={() => (hoveredIndex = i)}
				onmouseleave={() => (hoveredIndex = -1)}
			>
				<!-- Sharp 0px floating hover preview — desktop only -->
				{#if hoveredIndex === i && thumb}
					<div
						class="hover-img"
						in:imgEnter
						out:imgExit
						aria-hidden="true"
					>
						<img src={thumb} alt="" draggable="false" />
					</div>
				{/if}

				<!-- Compact sharp mobile thumbnail -->
				{#if miniThumb}
					<div class="mobile-thumb">
						<img src={miniThumb} alt={artwork.title} loading="lazy" draggable="false" />
					</div>
				{/if}

				<!-- Title & curatorial metadata -->
				<div class="index-content">
					<h2 class="index-title">{artwork.title}</h2>
					<div class="index-meta mono-label">
						{#if artwork.category}
							<span class="meta-cat">
								<span class="cat-marker" style="background-color: {markerColor};" aria-hidden="true"></span>
								{formatCategory(artwork.category)}
							</span>
						{/if}
						{#if artwork.year}
							<span>{artwork.year}</span>
						{/if}
						{#if artwork.dimensions}
							<span>{artwork.dimensions}</span>
						{/if}
						{#if artwork.materials}
							<span class="meta-materials">{artwork.materials}</span>
						{/if}
					</div>
				</div>

				<div class="index-right">
					{#if showPrice && artwork.price}
						<span class="index-price mono-label">€{artwork.price.toLocaleString()}</span>
					{:else if isAvailable}
						<span class="mono-label status-text available">Available</span>
					{:else if isSold}
						<span class="mono-label status-text">Sold</span>
					{:else if isPrivate}
						<span class="mono-label status-text">Private Collection</span>
					{/if}
					<span class="index-arrow mono-label" aria-hidden="true">→</span>
				</div>
			</a>
		</li>
	{/each}
</ul>

<style>
	.index-list {
		list-style: none;
		padding: 0;
		margin: var(--space-xl) 0 0;
		border-top: 1px solid var(--md-outline-variant);
	}

	.index-item {
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.index-link {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		padding: 1.55rem 0;
		text-decoration: none;
		color: inherit;
		overflow: hidden;
	}

	.index-link:hover {
		opacity: 1;
	}

	/* Sharp 0px floating hover preview (desktop only) */
	.hover-img {
		position: absolute;
		top: 50%;
		right: 11rem;
		transform: translateY(-50%);
		width: 210px;
		aspect-ratio: 4 / 3;
		border-radius: 0;
		overflow: hidden;
		z-index: 2;
		pointer-events: none;
		border: 1px solid var(--md-outline-variant);
		box-shadow: 0 18px 36px rgba(0, 0, 0, 0.16);
		background: var(--md-surface-container-low);
	}

	.hover-img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	.mobile-thumb {
		display: none;
		width: 56px;
		height: 56px;
		border-radius: 0;
		overflow: hidden;
		flex-shrink: 0;
		background: var(--md-surface-container);
	}

	.mobile-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.index-content {
		flex: 1;
		min-width: 0;
		position: relative;
		z-index: 1;
	}

	.index-title {
		font-family: var(--font-display);
		font-size: clamp(1.3rem, 2vw + 0.5rem, 2.05rem);
		font-weight: 400;
		line-height: 1.16;
		color: var(--md-on-surface);
		transition:
			transform 320ms var(--ease-gallery),
			opacity var(--dur-fast) var(--ease-gallery);
	}

	.index-link:hover .index-title {
		transform: translateX(0.65rem);
	}

	.index-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.35rem 1rem;
		margin-top: 0.5rem;
		font-size: 0.7rem;
		color: var(--md-outline);
		transition: transform 320ms var(--ease-gallery);
	}

	.index-link:hover .index-meta {
		transform: translateX(0.65rem);
	}

	.meta-cat {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--md-on-surface-variant);
	}

	.meta-materials {
		text-transform: none;
		letter-spacing: 0.01em;
	}

	.index-right {
		display: flex;
		align-items: center;
		gap: var(--space-lg);
		flex-shrink: 0;
		position: relative;
		z-index: 1;
	}

	.status-text {
		font-size: 0.7rem;
		color: var(--md-outline);
	}

	.status-text.available {
		color: var(--md-on-surface);
	}

	.index-price {
		font-size: 0.78rem;
		color: var(--md-on-surface);
	}

	.index-arrow {
		color: var(--md-outline);
		transition:
			transform var(--dur-fast) var(--ease-gallery),
			color var(--dur-fast) var(--ease-gallery);
	}

	.index-link:hover .index-arrow {
		transform: translateX(3px);
		color: var(--md-on-surface);
	}

	@media (max-width: 767px) {
		.hover-img,
		.index-arrow {
			display: none;
		}

		.mobile-thumb {
			display: block;
		}

		.index-link {
			padding: 1.1rem 0;
			gap: 0.85rem;
		}

		.index-title {
			font-size: 1.2rem;
		}

		.index-link:hover .index-title,
		.index-link:hover .index-meta {
			transform: none;
		}
	}

	@media (hover: none), (pointer: coarse) {
		.hover-img {
			display: none;
		}

		.mobile-thumb {
			display: block;
		}

		.index-link:hover .index-title,
		.index-link:hover .index-meta {
			transform: none;
		}
	}
</style>
