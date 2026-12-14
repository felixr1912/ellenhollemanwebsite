<script>
	import Carousel from '$lib/components/Carousel.svelte';
	import NewsletterStrip from '$lib/components/NewsletterStrip.svelte';
	import SEO from '$lib/components/SEO.svelte';
	import { assetUrl } from '$lib/directus';

	let { data } = $props();

	let formattedDate = $derived(() => {
		const d = data.item.date_published || data.item.date_created;
		if (!d) return '';
		return new Date(d).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase();
	});

	let readTime = $derived(() => {
		if (!data.item.body) return '3 MIN READ';
		const text = data.item.body.replace(/<[^>]*>/g, '');
		const words = text.split(/\s+/).length;
		const minutes = Math.max(1, Math.ceil(words / 200));
		return `${minutes} MIN READ`;
	});

	let images = $derived((data.item.images || [])
		.map(img => assetUrl(img.directus_files_id, { width: '1400', quality: '90', format: 'webp' }))
		.filter(Boolean));

	let thumbnails = $derived((data.item.images || [])
		.map(img => assetUrl(img.directus_files_id, { width: '200', height: '160', fit: 'cover', quality: '70', format: 'webp' }))
		.filter(Boolean));

	let ogImage = $derived(
		data.item.images?.[0]?.directus_files_id
			? assetUrl(data.item.images[0].directus_files_id, { width: '1200', height: '630', fit: 'cover', quality: '85', format: 'webp' })
			: ''
	);
</script>

<svelte:head>
	<title>{data.item.title} — {data.siteName}</title>
</svelte:head>

<SEO
	title="{data.item.title} — {data.siteName}"
	description={data.item.excerpt || data.item.title}
	image={ogImage}
	type="article"
/>

<article class="article-page">
	<div class="container">
		<div class="article-top-bar">
			<a href="/news" class="m3-back-btn">
				← Back to News
			</a>
		</div>

		<div class="article-header">
			<h1 class="article-title">{data.item.title}</h1>

			<div class="article-meta mono-label">
				{#if formattedDate()}
					<span>{formattedDate()}</span>
				{/if}
				{#if formattedDate()}<span>·</span>{/if}
				<span>{readTime()}</span>
			</div>
		</div>

		{#if images.length > 0}
			<div class="article-carousel">
				<Carousel {images} {thumbnails} alt={data.item.title} autoplay={false} showThumbnails={images.length > 1} />
			</div>
		{/if}

		{#if data.item.body}
			<div class="article-body">
				{@html data.item.body}
			</div>
		{/if}

		<NewsletterStrip
			compact={true}
			heading="Studio notes in your inbox"
			copy="Occasional letters when new paintings, stories, or exhibitions arrive."
		/>
	</div>
</article>

<style>
	.article-page {
		padding-bottom: var(--space-4xl);
	}

	.article-top-bar {
		padding: var(--space-xl) 0 var(--space-lg);
		margin-bottom: var(--space-2xl);
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.article-header {
		margin-bottom: var(--space-2xl);
		max-width: var(--content-width);
	}

	.article-title {
		font-family: var(--font-display);
		font-size: var(--step-4);
		font-weight: 400;
		line-height: 1.15;
		color: var(--md-on-surface);
		margin-bottom: var(--space-md);
	}

	.article-meta {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		flex-wrap: wrap;
		font-size: 0.72rem;
		color: var(--md-outline);
	}

	.article-carousel {
		margin-bottom: var(--space-3xl);
	}

	.article-carousel :global(.carousel-viewport) {
		aspect-ratio: 16 / 7;
	}

	.article-carousel :global(.carousel-viewport img) {
		width: 100%;
		height: 100%;
		object-fit: contain;
	}

	.article-carousel :global(.single-image) {
		aspect-ratio: 16 / 7;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.article-carousel :global(.single-image img) {
		max-width: 100%;
		max-height: 100%;
		width: auto;
		height: auto;
		object-fit: contain;
	}

	.article-body {
		max-width: var(--content-width);
		padding-bottom: var(--space-2xl);
	}

	.article-body :global(p) {
		font-size: var(--step-0);
		line-height: 1.85;
		color: var(--md-on-surface-variant);
		margin-bottom: var(--space-lg);
	}

	.article-body :global(h2) {
		font-family: var(--font-display);
		font-size: var(--step-2);
		color: var(--md-on-surface);
		margin-top: var(--space-2xl);
		margin-bottom: var(--space-md);
	}

	.article-body :global(h3) {
		font-family: var(--font-display);
		font-size: var(--step-1);
		color: var(--md-on-surface);
		margin-top: var(--space-xl);
		margin-bottom: var(--space-sm);
	}

	.article-body :global(img) {
		border-radius: 0;
		margin: var(--space-xl) 0;
	}

	.article-body :global(blockquote) {
		border-left: 1px solid var(--md-on-surface);
		padding-left: var(--space-lg);
		font-family: var(--font-display);
		font-style: italic;
		color: var(--md-on-surface);
		margin: var(--space-xl) 0;
	}

	.article-body :global(ul),
	.article-body :global(ol) {
		padding-left: var(--space-xl);
		margin-bottom: var(--space-lg);
		color: var(--md-on-surface-variant);
		line-height: 1.8;
	}

	.article-body :global(li) {
		margin-bottom: var(--space-sm);
		list-style: disc;
	}

	@media (max-width: 768px) {
		.article-carousel {
			margin-bottom: var(--space-2xl);
		}

		.article-carousel :global(.carousel-viewport),
		.article-carousel :global(.single-image) {
			aspect-ratio: 4 / 3;
		}

		.article-title {
			font-size: var(--step-3);
		}
	}
</style>
