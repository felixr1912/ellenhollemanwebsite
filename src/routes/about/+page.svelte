<script>
	import Carousel from '$lib/components/Carousel.svelte';
	import SEO from '$lib/components/SEO.svelte';
	import { assetUrl } from '$lib/directus';

	let { data } = $props();

	let aboutImages = $derived([data.about?.image1, data.about?.image2, data.about?.image3, data.about?.image4]
		.filter(Boolean)
		.map(img => assetUrl(img, { width: '1400', quality: '85', format: 'webp' })));

	let heroImage = $derived(data.about?.image1
		? assetUrl(data.about.image1, { width: '1400', quality: '85', format: 'webp' })
		: '');

	let cvUrl = $derived(data.about?.cv_file
		? assetUrl(data.about.cv_file)
		: '');
</script>

<svelte:head>
	<title>{data.pageTitles.about} — {data.siteName}</title>
</svelte:head>

<SEO
	title="{data.pageTitles.about} — {data.siteName}"
	description="Learn about Ellen Holleman, a Dutch painter, mixed-media artist, and spatial designer based in Zaltbommel, Netherlands."
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Ellen Holleman',
		jobTitle: 'Visual Artist',
		url: 'https://www.ellenholleman.nl/about',
		sameAs: [
			data.siteSettings?.social_instagram || '',
			data.siteSettings?.social_facebook || '',
			data.siteSettings?.social_linkedin || ''
		].filter(Boolean)
	}}
/>

<div class="container">
	<section class="about-section">
		<div class="about-header">
			<h1 class="page-title">{data.pageTitles.about}</h1>
			<p class="page-subtitle mono-label">{data.about?.title || 'Visual artist based in Zaltbommel, Netherlands'}</p>
		</div>

		<!-- Sharp 0px Architectural Hero Frame -->
		{#if aboutImages.length > 1}
			<div class="about-hero-image">
				<Carousel images={aboutImages} alt="Ellen Holleman" interval={6000} />
			</div>
		{:else if heroImage}
			<div class="about-hero-image">
				<img src={heroImage} alt="Ellen Holleman" loading="eager" draggable="false" />
			</div>
		{/if}

		<!-- Two-column Monograph Content -->
		<div class="about-columns">
			<div class="about-col story-col">
				<h2>Biography</h2>
				{#if data.about?.body}
					<div class="prose">
						{@html data.about.body}
					</div>
				{:else}
					<p class="placeholder-text">Ellen Holleman is a contemporary visual artist whose work explores the intersection of color, form, and emotion. Based in the Netherlands, she has been creating compelling visual narratives for over a decade.</p>
				{/if}
			</div>

			<div class="about-col statement-col">
				<h2>Artist Statement</h2>
				{#if data.about?.artist_statement}
					<div class="prose statement-prose">
						{@html data.about.artist_statement}
					</div>
				{:else}
					<p class="placeholder-text statement-text">"Art is a conversation between the conscious and unconscious mind. Each painting is an attempt to capture fleeting moments of clarity and translate them into visual language."</p>
				{/if}
			</div>
		</div>

		{#if cvUrl}
			<div class="cv-section">
				<a href={cvUrl} target="_blank" rel="noopener" class="btn btn-outline">
					Download Curriculum Vitae
				</a>
			</div>
		{/if}
	</section>
</div>

<style>
	.about-section {
		padding: var(--space-3xl) 0 var(--space-4xl);
	}

	.about-header {
		padding-bottom: var(--space-xl);
		margin-bottom: var(--space-2xl);
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.page-title {
		font-size: var(--step-5);
		font-weight: 400;
		margin-bottom: var(--space-xs);
	}

	.page-subtitle {
		font-size: 0.74rem;
		color: var(--md-outline);
	}

	/* Sharp 0px Hero Frame */
	.about-hero-image {
		width: 100%;
		border-radius: 0;
		overflow: hidden;
		margin-bottom: var(--space-3xl);
		background: var(--md-surface-container-low);
	}

	.about-hero-image img {
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 7;
		object-fit: cover;
	}

	.about-hero-image :global(.carousel-viewport) {
		aspect-ratio: 16 / 7;
	}

	.about-columns {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-3xl);
		margin-bottom: var(--space-3xl);
		align-items: start;
	}

	.about-col h2 {
		font-family: var(--font-display);
		font-size: var(--step-2);
		font-weight: 400;
		margin-bottom: var(--space-lg);
		color: var(--md-on-surface);
	}

	.about-col :global(p) {
		font-size: var(--step--1);
		line-height: 1.85;
		color: var(--md-on-surface-variant);
		margin-bottom: var(--space-md);
	}

	/* Indented Hairline-Ruled Artist Statement */
	.statement-col {
		padding-left: var(--space-2xl);
		border-left: 1px solid var(--md-outline-variant);
	}

	.statement-prose :global(p),
	.statement-text {
		font-family: var(--font-display);
		font-style: italic;
		font-size: var(--step-0);
		line-height: 1.75;
		color: var(--md-on-surface);
	}

	.placeholder-text {
		font-size: var(--step-0);
		line-height: 1.8;
		color: var(--md-on-surface-variant);
	}

	.cv-section {
		padding-top: var(--space-2xl);
		border-top: 1px solid var(--md-outline-variant);
	}

	@media (max-width: 768px) {
		.about-hero-image {
			margin-bottom: var(--space-2xl);
		}

		.about-hero-image img,
		.about-hero-image :global(.carousel-viewport) {
			aspect-ratio: 4 / 3;
		}

		.about-columns {
			grid-template-columns: 1fr;
			gap: var(--space-2xl);
		}

		.statement-col {
			padding-left: 0;
			padding-top: var(--space-xl);
			border-left: none;
			border-top: 1px solid var(--md-outline-variant);
		}
	}

	@media (max-width: 640px) {
		.about-section {
			padding: var(--space-2xl) 0 var(--space-3xl);
		}

		.cv-section .btn {
			width: 100%;
		}
	}
</style>
