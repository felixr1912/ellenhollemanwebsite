<script>
	import { assetUrl } from '$lib/directus';
	import { reveal } from '$lib/actions/reveal';

	/**
	 * @type {{ item: object, basePath?: string }}
	 */
	let { item, basePath = '/archive' } = $props();

	let firstImage = $derived(item.images?.[0]?.directus_files_id);
	let imageUrl = $derived(firstImage
		? assetUrl(firstImage, { width: '800', height: '500', fit: 'cover', quality: '80', format: 'webp' })
		: '');

	let categoryLabel = $derived(item.category
		? item.category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
		: '');

	const markerVars = {
		'cultural-productions': 'var(--cat-cultural-productions)',
		'urban-activism': 'var(--cat-urban-activism)',
		'spatial-design': 'var(--cat-spatial-design)',
		'specials': 'var(--cat-specials)'
	};

	let markerColor = $derived(markerVars[item.category] || 'var(--md-outline)');

	let readTime = $derived(() => {
		if (!item.description) return '';
		const words = item.description.replace(/<[^>]*>/g, '').split(/\s+/).length;
		const minutes = Math.max(1, Math.ceil(words / 200));
		return `${minutes} min read`;
	});

	let formattedDate = $derived(item.date_created
		? new Date(item.date_created).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase()
		: '');
</script>

<a href="{basePath}/{item.category}/{item.slug}" class="archive-card" use:reveal>
	<div class="card-image">
		{#if imageUrl}
			<img src={imageUrl} alt={item.title} loading="lazy" draggable="false" />
		{/if}
	</div>

	<div class="card-body">
		<div class="card-meta mono-label">
			{#if categoryLabel}
				<span class="meta-cat">
					<span class="cat-marker" style="background-color: {markerColor};" aria-hidden="true"></span>
					{categoryLabel}
				</span>
			{/if}
			{#if formattedDate}<span>· {formattedDate}</span>{/if}
			{#if readTime()}<span>· {readTime()}</span>{/if}
		</div>

		<h3 class="card-title">{item.title}</h3>

		{#if item.description}
			<p class="card-excerpt">
				{@html item.description.replace(/<[^>]*>/g, '').substring(0, 150)}{item.description.length > 150 ? '...' : ''}
			</p>
		{/if}

		<span class="card-link mono-label">
			Read article →
		</span>
	</div>
</a>

<style>
	.archive-card {
		display: block;
		text-decoration: none;
		color: inherit;
		padding-bottom: var(--space-lg);
		border-bottom: 1px solid var(--md-outline-variant);
		transition: border-color var(--dur-fast) var(--ease-gallery);
	}

	.archive-card:hover {
		opacity: 1;
		border-bottom-color: var(--md-on-surface);
	}

	.card-image {
		position: relative;
		aspect-ratio: 16 / 10;
		border-radius: 0;
		overflow: hidden;
		background: var(--md-surface-container-low);
		margin-bottom: var(--space-md);
	}

	.card-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform var(--dur-slow) var(--ease-gallery);
	}

	.archive-card:hover .card-image img {
		transform: scale(1.02);
	}

	.card-body {
		padding: 0;
	}

	.card-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.35rem 0.5rem;
		font-size: 0.68rem;
		color: var(--md-outline);
		margin-bottom: var(--space-sm);
	}

	.meta-cat {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--md-on-surface-variant);
	}

	.card-title {
		font-family: var(--font-display);
		font-size: var(--step-2);
		font-weight: 400;
		margin-bottom: var(--space-sm);
		line-height: 1.2;
		color: var(--md-on-surface);
	}

	.card-excerpt {
		font-size: var(--step--1);
		color: var(--md-on-surface-variant);
		line-height: 1.65;
		margin-bottom: var(--space-md);
	}

	.card-link {
		display: inline-block;
		font-size: 0.7rem;
		color: var(--md-on-surface);
		border-bottom: 1px solid transparent;
		transition: border-color var(--dur-fast) var(--ease-gallery);
	}

	.archive-card:hover .card-link {
		border-bottom-color: var(--md-on-surface);
	}
</style>
