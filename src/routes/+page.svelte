<script>
	import Carousel from '$lib/components/Carousel.svelte';
	import SEO from '$lib/components/SEO.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { assetUrl } from '$lib/directus';

	let { data } = $props();

	let carouselImages = $derived(
		data.carouselFileIds?.length > 0
			? data.carouselFileIds.map(id => assetUrl(id, { width: '1600', height: '900', fit: 'cover', quality: '85', format: 'webp' }))
			: data.carouselArtworks
				.filter(a => a.images?.length > 0)
				.map(a => assetUrl(a.images[0].directus_files_id, { width: '1600', height: '900', fit: 'cover', quality: '85', format: 'webp' }))
	);

	let featuredArtwork = $derived(data.featuredArtwork || null);
	let featuredImg = $derived(
		featuredArtwork?.images?.[0]?.directus_files_id
			? assetUrl(featuredArtwork.images[0].directus_files_id, { width: '1200', quality: '90', format: 'webp' })
			: ''
	);
	let featuredHref = $derived(
		featuredArtwork?.category && featuredArtwork?.slug
			? `/portfolio/${featuredArtwork.category}/${featuredArtwork.slug}`
			: '/portfolio'
	);
	let featuredSafeSlug = $derived(
		(featuredArtwork?.slug || String(featuredArtwork?.id || 'featured')).replace(/[^a-zA-Z0-9_-]/g, '-')
	);

	let featuredSpecLine = $derived(
		[featuredArtwork?.materials, featuredArtwork?.dimensions, featuredArtwork?.year]
			.filter(Boolean)
			.join(' · ')
	);

	let eventDateText = $derived.by(() => {
		if (!data.featuredEvent?.date) return '';
		const d = new Date(data.featuredEvent.date);
		if (Number.isNaN(d.getTime())) return '';
		return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase();
	});

	let latestNewsDate = $derived.by(() => {
		const raw = data.latestNews?.date_published || data.latestNews?.date_created;
		if (!raw) return '';
		const d = new Date(raw);
		if (Number.isNaN(d.getTime())) return '';
		return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase();
	});
</script>

<svelte:head>
	<title>{data.siteName} — {data.pageTitles.home}</title>
</svelte:head>

<SEO
	title="{data.siteName} — {data.pageTitles.home}"
	description={data.siteSettings?.description || 'Ellen Holleman is a painter, mixed-media visual artist, and spatial designer based in Zaltbommel, Netherlands.'}
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: data.siteName,
		url: 'https://www.ellenholleman.nl',
		description: data.siteSettings?.description || 'Ellen Holleman is a painter, mixed-media visual artist, and spatial designer based in Zaltbommel, Netherlands.',
		author: { '@type': 'Person', name: 'Ellen Holleman', jobTitle: 'Visual Artist' }
	}}
/>

<div class="home-gallery">
	<!-- Hero Showcase (no text underneath) -->
	<section class="hero container">
		{#if carouselImages.length > 0}
			<Carousel
				images={carouselImages}
				alt="Featured artwork by Ellen Holleman"
				interval={6000}
				expressive={true}
			/>
		{/if}
	</section>

	<!-- Featured Work — Single Monograph Spotlight -->
	{#if featuredArtwork}
		<section class="featured-work container" use:reveal>
			<div class="featured-header">
				<span class="mono-label featured-kicker">Featured Work</span>
				<a href="/portfolio" class="mono-label featured-all-link">View All Works →</a>
			</div>

			<div class="featured-stage">
				<a
					href={featuredHref}
					class="featured-frame"
					style="view-transition-name: artwork-{featuredSafeSlug};"
					aria-label="View {featuredArtwork.title}"
				>
					{#if featuredImg}
						<img
							src={featuredImg}
							alt={featuredArtwork.title}
							loading="lazy"
							draggable="false"
						/>
					{/if}
				</a>

				<div class="featured-details" class:has-image={Boolean(featuredImg)}>
					<div class="featured-info">
						<h2 class="featured-title">
							<a href={featuredHref}>{featuredArtwork.title}</a>
						</h2>

						{#if featuredSpecLine}
							<span class="featured-spec">{featuredSpecLine}</span>
						{/if}
					</div>

					<a href={featuredHref} class="featured-link mono-label">View Work →</a>
				</div>
			</div>
		</section>
	{/if}

	<!-- Clean 3-Column Editorial Ledger -->
	<section class="ledger container">
		<div class="ledger-grid">
			<!-- Column 1: Featured Exhibition -->
			<a href="/calendar" class="ledger-col" use:reveal={{ delay: 0 }}>
				<div class="ledger-top">
					<span class="mono-label ledger-kicker">{data.featuredEventStatus || 'Exhibition Calendar'}</span>
					{#if eventDateText}
						<span class="mono-label ledger-meta-tag">{eventDateText}</span>
					{/if}
				</div>
				{#if data.featuredEvent}
					<h2 class="ledger-heading">{data.featuredEvent.title}</h2>
					{#if data.featuredEvent.location}
						<p class="ledger-meta">{data.featuredEvent.location}</p>
					{/if}
				{:else}
					<h2 class="ledger-heading">Exhibitions &amp; Open Studios</h2>
					<p class="ledger-meta">Explore upcoming shows and past events</p>
				{/if}
				<span class="ledger-link mono-label">View Calendar →</span>
			</a>

			<!-- Column 2: Latest from News -->
			<a href={data.latestNews ? `/news/${data.latestNews.slug}` : '/news'} class="ledger-col" use:reveal={{ delay: 70 }}>
				<div class="ledger-top">
					<span class="mono-label ledger-kicker">Latest from News</span>
					{#if latestNewsDate}
						<span class="mono-label ledger-meta-tag">{latestNewsDate}</span>
					{/if}
				</div>
				{#if data.latestNews}
					<h2 class="ledger-heading">{data.latestNews.title}</h2>
				{:else}
					<h2 class="ledger-heading">Studio Notes &amp; Publications</h2>
				{/if}
				<span class="ledger-link mono-label">Read Story →</span>
			</a>

			<!-- Column 3: Available Works -->
			<a href="/available" class="ledger-col" use:reveal={{ delay: 140 }}>
				<div class="ledger-top">
					<span class="mono-label ledger-kicker">Acquisitions</span>
					{#if data.availableCount > 0}
						<span class="mono-label ledger-meta-tag">{data.availableCount} Available</span>
					{/if}
				</div>
				<h2 class="ledger-heading">Bring Original Art Home</h2>
				<p class="ledger-meta">Browse original paintings and mixed-media works currently available from the studio.</p>
				<span class="ledger-link mono-label">Available Works →</span>
			</a>
		</div>
	</section>
</div>

<style>
	.home-gallery {
		position: relative;
	}

	.hero {
		padding-top: var(--space-lg);
		padding-bottom: var(--space-3xl);
	}

	/* Featured Work — Single Monograph Spotlight */
	.featured-work {
		padding-bottom: var(--space-4xl);
	}

	.featured-header {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-md);
		padding-top: var(--space-lg);
		margin-bottom: var(--space-2xl);
		border-top: 1px solid var(--md-outline-variant);
	}

	.featured-kicker {
		color: var(--md-outline);
		font-size: 0.7rem;
	}

	.featured-all-link {
		color: var(--md-on-surface-variant);
		font-size: 0.7rem;
		border-bottom: 1px solid transparent;
		transition:
			color var(--dur-fast) var(--ease-gallery),
			border-color var(--dur-fast) var(--ease-gallery);
	}

	.featured-all-link:hover {
		color: var(--md-on-surface);
		border-bottom-color: var(--md-on-surface);
	}

	.featured-stage {
		width: fit-content;
		max-width: 100%;
		margin-inline: auto;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.9rem;
	}

	.featured-frame {
		display: block;
		overflow: hidden;
		border-radius: 0;
		background: var(--md-surface-container-low);
	}

	.featured-frame img {
		width: auto;
		max-width: 100%;
		max-height: 68vh;
		height: auto;
		display: block;
		transition: transform var(--dur-slow) var(--ease-gallery);
	}

	.featured-frame:hover img {
		transform: scale(1.015);
	}

	.featured-details {
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		column-gap: 1.5rem;
		row-gap: 0.4rem;
		min-width: 0;
	}

	.featured-details.has-image {
		width: 0;
		min-width: 100%;
	}

	.featured-info {
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		align-items: baseline;
		column-gap: 1rem;
		row-gap: 0.25rem;
		min-width: 0;
	}

	.featured-title {
		font-family: var(--font-display);
		font-size: var(--step-1);
		font-weight: 400;
		line-height: 1.25;
		color: var(--md-on-surface);
	}

	.featured-title a {
		color: inherit;
		text-decoration: none;
	}

	.featured-title a:hover {
		opacity: 0.78;
	}

	.featured-spec {
		font-size: var(--step--1);
		color: var(--md-outline);
		line-height: 1.4;
	}

	.featured-link {
		margin-left: auto;
		font-size: 0.68rem;
		padding-bottom: 0.12rem;
		color: var(--md-on-surface);
		border-bottom: 1px solid var(--md-outline-variant);
		text-decoration: none;
		white-space: nowrap;
		transition: border-color var(--dur-fast) var(--ease-gallery);
	}

	.featured-link:hover {
		border-bottom-color: var(--md-on-surface);
	}

	/* Clean 3-Column Typographic Ledger */
	.ledger {
		padding-bottom: var(--space-4xl);
	}

	.ledger-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--md-outline-variant);
	}

	.ledger-col {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		padding: var(--space-2xl) var(--space-xl);
		border-right: 1px solid var(--md-outline-variant);
		text-decoration: none;
		color: inherit;
		transition: background-color var(--dur-fast) var(--ease-gallery);
	}

	.ledger-col:first-child {
		padding-left: 0;
	}

	.ledger-col:last-child {
		padding-right: 0;
		border-right: none;
	}

	.ledger-col:hover {
		opacity: 1;
	}

	.ledger-top {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-sm);
		flex-wrap: wrap;
	}

	.ledger-kicker {
		color: var(--md-outline);
		font-size: 0.68rem;
	}

	.ledger-meta-tag {
		color: var(--md-on-surface-variant);
		font-size: 0.68rem;
	}

	.ledger-heading {
		font-family: var(--font-display);
		font-size: var(--step-2);
		font-weight: 400;
		line-height: 1.2;
		color: var(--md-on-surface);
	}

	.ledger-meta {
		font-size: var(--step--1);
		color: var(--md-on-surface-variant);
		line-height: 1.6;
	}

	.ledger-link {
		margin-top: auto;
		padding-top: var(--space-sm);
		color: var(--md-on-surface);
		width: fit-content;
		border-bottom: 1px solid transparent;
		transition: border-color var(--dur-fast) var(--ease-gallery);
	}

	.ledger-col:hover .ledger-link {
		border-bottom-color: var(--md-on-surface);
	}

	@media (max-width: 960px) {
		.featured-frame img {
			max-height: 62vh;
		}

		.ledger-grid {
			grid-template-columns: 1fr;
		}

		.ledger-col {
			padding: var(--space-xl) 0;
			border-right: none;
			border-bottom: 1px solid var(--md-outline-variant);
		}
	}

	@media (max-width: 640px) {
		.hero {
			padding-bottom: var(--space-2xl);
		}

		.featured-work,
		.ledger {
			padding-bottom: var(--space-3xl);
		}

		.featured-details {
			column-gap: 0.85rem;
		}

		.featured-title {
			font-size: var(--step-0);
		}
	}
</style>
