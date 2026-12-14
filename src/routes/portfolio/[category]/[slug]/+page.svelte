<script>
	import ContactForm from '$lib/components/ContactForm.svelte';
	import Lightbox from '$lib/components/Lightbox.svelte';
	import NewsletterModal from '$lib/components/NewsletterModal.svelte';
	import SEO from '$lib/components/SEO.svelte';
	import { assetUrl } from '$lib/directus';

	let { data } = $props();

	let showInquiry = $state(false);
	let showLightbox = $state(false);
	let showNewsletter = $state(false);
	let lightboxIndex = $state(0);
	let dialogEl = $state(null);

	let images = $derived((data.artwork.images || [])
		.map(img => assetUrl(img.directus_files_id, { width: '1200', quality: '90', format: 'webp' }))
		.filter(Boolean));

	const markerVars = {
		'paintings': 'var(--cat-paintings)',
		'mixed-media': 'var(--cat-mixed-media)',
		'portraits': 'var(--cat-portraits)',
		'murals': 'var(--cat-murals)'
	};

	let categoryLabel = $derived(data.artwork.category
		? data.artwork.category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
		: '');

	let markerColor = $derived(markerVars[data.artwork.category] || 'var(--md-outline)');

	let isMural = $derived(data.artwork.category === 'murals');
	let isAvailable = $derived(data.artwork.availability === 'available');
	let isSold = $derived(data.artwork.availability === 'sold');
	let isPrivateCollection = $derived(data.artwork.availability === 'private_collection');
	let safeSlug = $derived((data.artwork.slug || String(data.artwork.id || 'item')).replace(/[^a-zA-Z0-9_-]/g, '-'));

	function openInquiry() {
		showInquiry = true;
		dialogEl?.showModal();
	}

	function closeInquiry() {
		showInquiry = false;
		dialogEl?.close();
	}

	function openLightbox(index = 0) {
		lightboxIndex = index;
		showLightbox = true;
	}
</script>

<svelte:head>
	<title>{data.artwork.title} — {data.categoryTitle} — {data.siteName}</title>
</svelte:head>

<SEO
	title="{data.artwork.title} — {data.categoryTitle} — {data.siteName}"
	description="{data.artwork.title}{data.artwork.materials ? ` — ${data.artwork.materials}` : ''}{data.artwork.dimensions ? `, ${data.artwork.dimensions}` : ''} by Ellen Holleman."
	image={data.artwork.images?.[0]?.directus_files_id ? assetUrl(data.artwork.images[0].directus_files_id, { width: '1200', height: '630', fit: 'cover', quality: '85', format: 'webp' }) : ''}
	type="article"
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'VisualArtwork',
		name: data.artwork.title,
		artist: { '@type': 'Person', name: 'Ellen Holleman' },
		artMedium: data.artwork.materials || undefined,
		artform: data.categoryTitle,
		dateCreated: data.artwork.year || undefined,
		image: data.artwork.images?.[0]?.directus_files_id ? assetUrl(data.artwork.images[0].directus_files_id, { width: '1200', quality: '85' }) : undefined,
		offers: data.artwork.availability === 'available' ? { '@type': 'Offer', availability: 'https://schema.org/InStock', priceCurrency: 'EUR' } : undefined
	}}
/>

<div class="container detail-page">
	<div class="detail-top-bar">
		<a href="/portfolio" class="m3-back-btn">
			← Back to Portfolio
		</a>
	</div>

	<section class="artwork-detail">
		<div class="artwork-gallery">
			{#if images.length > 0}
				<div class="canvas-stage">
					<button
						type="button"
						class="primary-canvas-btn"
						style="view-transition-name: artwork-{safeSlug};"
						onclick={() => openLightbox(0)}
						aria-label="Inspect {data.artwork.title} full-screen"
					>
						<img
							src={images[0]}
							alt={data.artwork.title}
							loading="eager"
							draggable="false"
						/>
					</button>
				</div>

				<div class="stage-bar">
					<button type="button" class="inspect-link mono-label" onclick={() => openLightbox(0)}>
						Inspect Full-Screen ↗
					</button>
				</div>
			{/if}
		</div>

		<div class="artwork-card">
			{#if categoryLabel}
				<div class="category-row mono-label">
					<span class="cat-marker" style="background-color: {markerColor};" aria-hidden="true"></span>
					<span>{categoryLabel}</span>
				</div>
			{/if}

			<h1 class="artwork-title">{data.artwork.title}</h1>

			{#if data.artwork.description}
				<div class="about-text">
					{@html data.artwork.description}
				</div>
			{/if}

			{#if !isMural}
				<dl class="artwork-meta">
					{#if data.artwork.year}
						<div class="meta-row">
							<dt class="meta-label mono-label">Year</dt>
							<dd class="meta-value mono-value">{data.artwork.year}</dd>
						</div>
					{/if}

					{#if data.artwork.materials}
						<div class="meta-row">
							<dt class="meta-label mono-label">Medium</dt>
							<dd class="meta-value">{data.artwork.materials}</dd>
						</div>
					{/if}

					{#if data.artwork.dimensions}
						<div class="meta-row">
							<dt class="meta-label mono-label">Dimensions</dt>
							<dd class="meta-value mono-value">{data.artwork.dimensions}</dd>
						</div>
					{/if}

					{#if data.artwork.collection_name}
						<div class="meta-row">
							<dt class="meta-label mono-label">Provenance</dt>
							<dd class="meta-value">{data.artwork.collection_name}</dd>
						</div>
					{/if}

					{#if data.artwork.price}
						<div class="meta-row">
							<dt class="meta-label mono-label">Price</dt>
							<dd class="meta-value price-value">€{data.artwork.price.toLocaleString()}</dd>
						</div>
					{/if}
				</dl>
			{/if}

			{#if !isMural}
				<button class="inquire-btn mono-label" onclick={openInquiry}>
					Inquire About This Work
				</button>
			{/if}

			{#if isAvailable}
				<div class="availability mono-label">
					<span class="availability-square available"></span>
					Available for purchase
				</div>
			{:else if isSold}
				<div class="availability mono-label">
					<span class="availability-square"></span>
					Sold
				</div>
			{:else if isPrivateCollection}
				<div class="availability mono-label">
					<span class="availability-square"></span>
					Private Collection
				</div>
			{/if}

			{#if isSold || isPrivateCollection}
				<div class="sold-newsletter">
					<button
						type="button"
						class="sold-newsletter-link mono-label"
						onclick={() => (showNewsletter = true)}
					>
						Get notified of new works →
					</button>
				</div>
			{/if}
		</div>
	</section>

	{#if images.length > 1}
		<section class="visual-essay">
			<span class="mono-label essay-heading">Surface Studies &amp; Details</span>
			<div class="essay-sequence">
				{#each images.slice(1) as src, i (src)}
					<button
						type="button"
						class="essay-frame"
						onclick={() => openLightbox(i + 1)}
						aria-label="Inspect {data.artwork.title} detail {i + 2}"
					>
						<img
							{src}
							alt="{data.artwork.title} — detail {i + 2}"
							loading="lazy"
							draggable="false"
						/>
					</button>
				{/each}
			</div>
		</section>
	{/if}
</div>

<!-- Studio Lightbox -->
<Lightbox
	bind:open={showLightbox}
	{images}
	initialIndex={lightboxIndex}
	title={data.artwork.title}
	onInquire={!isMural ? () => { showLightbox = false; openInquiry(); } : null}
/>

<!-- Inquiry Modal -->
<dialog bind:this={dialogEl} class="inquiry-dialog" onclose={closeInquiry}>
	<button class="close-btn mono-label" onclick={closeInquiry} aria-label="Close">
		✕
	</button>

	<div class="modal-content">
		<span class="mono-label modal-kicker">Artwork Inquiry</span>
		<h2>{data.artwork.title}</h2>
		<ContactForm artworkTitle={data.artwork.title} />
	</div>
</dialog>

<NewsletterModal bind:open={showNewsletter} />

<style>
	.detail-page {
		padding-bottom: var(--space-4xl);
		overflow-x: hidden;
	}

	.detail-top-bar {
		padding: var(--space-xl) 0 var(--space-lg);
		margin-bottom: var(--space-2xl);
		border-bottom: 1px solid var(--md-outline-variant);
	}

	/* Two-column gallery monograph layout */
	.artwork-detail {
		display: grid;
		grid-template-columns: 1.25fr 0.85fr;
		gap: clamp(2rem, 4vw, 4.5rem);
		align-items: start;
		min-width: 0;
	}

	/* True natural aspect ratio gallery */
	.artwork-gallery {
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.canvas-stage {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.primary-canvas-btn {
		padding: 0;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		cursor: zoom-in;
		border-radius: 0;
		overflow: hidden;
		box-shadow:
			0 18px 46px rgba(0, 0, 0, 0.14),
			0 2px 8px rgba(0, 0, 0, 0.06);
		transition:
			transform var(--dur-base) var(--ease-gallery),
			box-shadow var(--dur-base) var(--ease-gallery);
	}

	.primary-canvas-btn:hover {
		transform: translateY(-2px);
		box-shadow:
			0 24px 56px rgba(0, 0, 0, 0.18),
			0 4px 12px rgba(0, 0, 0, 0.08);
	}

	.primary-canvas-btn img {
		width: auto;
		max-width: 100%;
		max-height: 78vh;
		height: auto;
		display: block;
	}

	.stage-bar {
		display: flex;
		justify-content: flex-end;
		padding-top: var(--space-sm);
	}

	.inspect-link {
		color: var(--md-on-surface-variant);
		padding: 0.2rem 0;
		border-bottom: 1px solid transparent;
		transition:
			color var(--dur-fast) var(--ease-gallery),
			border-color var(--dur-fast) var(--ease-gallery);
	}

	.inspect-link:hover {
		color: var(--md-on-surface);
		border-bottom-color: var(--md-on-surface);
	}

	.visual-essay {
		margin-top: var(--space-3xl);
		padding-top: var(--space-xl);
		border-top: 1px solid var(--md-outline-variant);
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
	}

	.essay-heading {
		color: var(--md-outline);
		font-size: 0.7rem;
	}

	.essay-sequence {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(1rem, 2.2vw, 2rem);
	}

	.essay-frame {
		padding: 0;
		width: 100%;
		aspect-ratio: 4 / 5;
		display: block;
		border-radius: 0;
		overflow: hidden;
		cursor: zoom-in;
		background: var(--md-surface-container-low);
		box-shadow: none;
	}

	.essay-frame img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
		transition: transform var(--dur-slow) var(--ease-gallery);
	}

	.essay-frame:hover img {
		transform: scale(1.015);
	}

	/* Borderless Sticky Curatorial Column */
	.artwork-card {
		position: sticky;
		top: 98px;
		background: transparent;
		border: none;
		border-radius: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
		min-width: 0;
		word-break: break-word;
	}

	.category-row {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--md-on-surface-variant);
		font-size: 0.72rem;
	}

	.artwork-title {
		font-family: var(--font-display);
		font-size: var(--step-4);
		font-weight: 400;
		line-height: 1.12;
		color: var(--md-on-surface);
	}

	.about-text {
		color: var(--md-on-surface-variant);
		font-size: var(--step--1);
		line-height: 1.75;
	}

	.about-text :global(p) {
		margin-bottom: var(--space-sm);
	}

	/* Hairline-ruled Metadata Ledger */
	.artwork-meta {
		border-top: 1px solid var(--md-outline-variant);
		display: flex;
		flex-direction: column;
	}

	.meta-row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-md);
		padding: 0.78rem 0;
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.meta-label {
		font-size: 0.68rem;
		color: var(--md-outline);
		flex-shrink: 0;
	}

	.meta-value {
		font-size: var(--step--1);
		font-weight: 400;
		color: var(--md-on-surface);
		text-align: right;
	}

	.meta-value.mono-value {
		font-family: var(--font-mono);
		font-size: 0.86rem;
		font-variant-numeric: tabular-nums;
	}

	.price-value {
		font-family: var(--font-display);
		font-size: var(--step-1);
		font-weight: 400;
	}

	.inquire-btn {
		width: 100%;
		padding: 0.95rem 1.5rem;
		color: var(--md-on-primary);
		background: var(--md-primary);
		border: 1px solid var(--md-primary);
		border-radius: 0;
		cursor: pointer;
		transition:
			background-color var(--dur-fast) var(--ease-gallery),
			opacity var(--dur-fast) var(--ease-gallery);
	}

	.inquire-btn:hover {
		opacity: 0.86;
	}

	.availability {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		font-size: 0.7rem;
		color: var(--md-on-surface-variant);
	}

	.availability-square {
		width: 6px;
		height: 6px;
		border-radius: 0;
		background: var(--md-outline);
		flex-shrink: 0;
	}

	.availability-square.available {
		background: var(--md-on-surface);
	}

	.sold-newsletter {
		padding-top: var(--space-md);
		border-top: 1px solid var(--md-outline-variant);
		text-align: center;
	}

	.sold-newsletter-link {
		font-size: 0.68rem;
		color: var(--md-on-surface-variant);
		padding-bottom: 0.18rem;
		border-bottom: 1px solid var(--md-outline-variant);
		transition:
			color var(--dur-fast) var(--ease-gallery),
			border-color var(--dur-fast) var(--ease-gallery);
	}

	.sold-newsletter-link:hover {
		color: var(--md-on-surface);
		border-bottom-color: var(--md-on-surface);
	}

	/* Sharp Dialog */
	.inquiry-dialog {
		max-width: 580px;
		width: 90vw;
		padding: var(--space-2xl) var(--space-xl);
		border-radius: 0;
		border: 1px solid var(--md-outline-variant);
		background: var(--md-surface);
	}

	.close-btn {
		position: absolute;
		top: var(--space-md);
		right: var(--space-md);
		width: 32px;
		height: 32px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 0;
		background: transparent;
		border: 1px solid var(--md-outline-variant);
		color: var(--md-on-surface-variant);
		transition:
			border-color var(--dur-fast) var(--ease-gallery),
			color var(--dur-fast) var(--ease-gallery);
		cursor: pointer;
	}

	.close-btn:hover {
		color: var(--md-on-surface);
		border-color: var(--md-on-surface);
	}

	.modal-content {
		display: flex;
		flex-direction: column;
		align-items: stretch;
	}

	.modal-kicker {
		color: var(--md-outline);
		margin-bottom: var(--space-xs);
	}

	.modal-content h2 {
		font-family: var(--font-display);
		font-size: var(--step-3);
		font-weight: 400;
		margin-bottom: var(--space-lg);
	}

	@media (max-width: 1100px) {
		.artwork-detail {
			grid-template-columns: 1fr;
			gap: var(--space-2xl);
		}

		.artwork-card {
			position: static;
		}
	}

	@media (max-width: 640px) {
		.detail-page {
			padding-bottom: var(--space-2xl);
		}

		.detail-top-bar {
			padding: var(--space-md) 0;
			margin-bottom: var(--space-lg);
		}

		.artwork-title {
			font-size: var(--step-3);
		}

		.visual-essay {
			margin-top: var(--space-2xl);
		}

		.essay-sequence {
			grid-template-columns: 1fr;
			gap: var(--space-md);
		}

		.inquiry-dialog {
			width: 95vw;
			padding: var(--space-xl) var(--space-lg);
		}
	}
</style>
