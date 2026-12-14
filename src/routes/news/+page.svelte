<script>
	import SEO from '$lib/components/SEO.svelte';
	import { assetUrl } from '$lib/directus';

	let { data } = $props();

	let sortOrder = $state('newest');

	let sortedItems = $derived(
		sortOrder === 'newest'
			? [...data.items].sort((a, b) => new Date(b.date_published || b.date_created) - new Date(a.date_published || a.date_created))
			: [...data.items].sort((a, b) => new Date(a.date_published || a.date_created) - new Date(b.date_published || b.date_created))
	);

	function formatDate(dateStr) {
		if (!dateStr) return '';
		return new Date(dateStr).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase();
	}

	function formatCategory(cat) {
		if (!cat) return '';
		return cat.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
	}

	function readTime(body) {
		if (!body) return '';
		const words = body.replace(/<[^>]*>/g, '').split(/\s+/).length;
		const mins = Math.max(1, Math.ceil(words / 200));
		return `${mins} MIN READ`;
	}

	function toggleSort() {
		sortOrder = sortOrder === 'newest' ? 'oldest' : 'newest';
	}
</script>

<svelte:head>
	<title>{data.pageTitles.news} — {data.siteName}</title>
</svelte:head>

<SEO
	title="{data.pageTitles.news} — {data.siteName}"
	description="News, updates, and newsletters from Ellen Holleman — visual artist."
/>

<div class="container">
	<section class="news-section">
		<div class="page-header">
			<div class="page-header-title">
				<h1 class="page-title">{data.pageTitles.news}</h1>
				<p class="page-subtitle">Studio notes and publications</p>
			</div>

			<button class="sort-btn mono-label" onclick={toggleSort} aria-label="Toggle sort order">
				<span>{sortOrder === 'newest' ? 'Newest first ↓' : 'Oldest first ↑'}</span>
			</button>
		</div>

		{#if sortedItems.length > 0}
			<ul class="news-list">
				{#each sortedItems as item (item.id || item.slug)}
					{@const firstImage = item.images?.[0]?.directus_files_id}
					{@const thumb = firstImage
						? assetUrl(firstImage, { width: '320', height: '240', fit: 'cover', quality: '82', format: 'webp' })
						: ''}
					<li class="news-item">
						<a href="/news/{item.slug}" class="news-link">
							<div class="news-content">
								<h2 class="news-title">{item.title}</h2>
								<div class="news-meta mono-label">
									{#if item.category}
										<span class="meta-tag">{formatCategory(item.category)}</span>
									{/if}
									{#if item.date_published || item.date_created}
										<span>{formatDate(item.date_published || item.date_created)}</span>
									{/if}
									{#if item.body}
										<span>{readTime(item.body)}</span>
									{/if}
								</div>
							</div>

							<div class="news-trailing">
								{#if thumb}
									<div class="news-thumb">
										<img src={thumb} alt={item.title} loading="lazy" draggable="false" />
									</div>
								{/if}
								<span class="news-arrow mono-label" aria-hidden="true">→</span>
							</div>
						</a>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="empty-state">No posts yet, check back soon.</p>
		{/if}
	</section>
</div>

<style>
	.news-section {
		padding: var(--space-3xl) 0 var(--space-4xl);
	}

	.page-header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--space-lg);
		padding-bottom: var(--space-xl);
		border-bottom: 1px solid var(--md-outline-variant);
		flex-wrap: wrap;
	}

	.page-title {
		font-size: var(--step-5);
		font-weight: 400;
		margin-bottom: var(--space-xs);
	}

	.page-subtitle {
		font-size: var(--step-0);
		color: var(--md-on-surface-variant);
	}

	.sort-btn {
		padding: 0.45rem 0.9rem;
		font-size: 0.72rem;
		color: var(--md-on-surface);
		border: 1px solid var(--md-outline-variant);
		border-radius: 0;
		background: transparent;
		cursor: pointer;
		transition: border-color var(--dur-fast) var(--ease-gallery);
		white-space: nowrap;
		flex-shrink: 0;
	}

	.sort-btn:hover {
		border-color: var(--md-on-surface);
	}

	.news-list {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.news-item {
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.news-link {
		position: relative;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		gap: clamp(1rem, 3vw, 2rem);
		padding: 1.85rem 0;
		text-decoration: none;
		color: inherit;
		cursor: pointer;
	}

	.news-link:hover {
		opacity: 1;
	}

	.news-content {
		flex: 1;
		min-width: 0;
	}

	.news-title {
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 2.2vw + 0.6rem, 2.8rem);
		font-weight: 400;
		line-height: 1.14;
		color: var(--md-on-surface);
		transition:
			transform 320ms var(--ease-gallery),
			opacity var(--dur-fast) var(--ease-gallery);
	}

	.news-link:hover .news-title {
		transform: translateX(0.35rem);
	}

	.news-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1.15rem;
		margin-top: 0.75rem;
		font-size: 0.7rem;
		color: var(--md-outline);
		transition: transform 320ms var(--ease-gallery);
	}

	.news-link:hover .news-meta {
		transform: translateX(0.35rem);
	}

	.meta-tag {
		color: var(--md-on-surface-variant);
	}

	.news-trailing {
		display: flex;
		align-items: center;
		gap: var(--space-lg);
		flex-shrink: 0;
	}

	.news-thumb {
		width: 128px;
		aspect-ratio: 4 / 3;
		border-radius: 0;
		overflow: hidden;
		background: var(--md-surface-container-low);
		border: 1px solid var(--md-outline-variant);
		flex-shrink: 0;
	}

	.news-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
		transition: transform var(--dur-slow) var(--ease-gallery);
	}

	.news-link:hover .news-thumb img {
		transform: scale(1.03);
	}

	.news-arrow {
		flex-shrink: 0;
		color: var(--md-outline);
		transition:
			transform var(--dur-fast) var(--ease-gallery),
			color var(--dur-fast) var(--ease-gallery);
	}

	.news-link:hover .news-arrow {
		transform: translateX(3px);
		color: var(--md-on-surface);
	}

	.empty-state {
		text-align: center;
		color: var(--md-outline);
		font-size: var(--step-0);
		padding: var(--space-4xl) 0;
	}

	@media (max-width: 767px) {
		.news-arrow {
			display: none;
		}

		.news-trailing {
			gap: 0;
		}

		.news-thumb {
			width: 84px;
		}

		.news-link {
			padding: 1.5rem 0;
		}

		.news-title {
			font-size: clamp(1.35rem, 5vw, 1.9rem);
		}

		.news-link:hover .news-title,
		.news-link:hover .news-meta {
			transform: none;
		}

		.page-header {
			align-items: flex-start;
			flex-direction: column;
		}
	}

	@media (hover: none), (pointer: coarse) {
		.news-link:hover .news-title,
		.news-link:hover .news-meta {
			transform: none;
		}

		.news-link:hover .news-thumb img {
			transform: none;
		}
	}

	@media (max-width: 640px) {
		.news-section {
			padding: var(--space-2xl) 0 var(--space-3xl);
		}
	}
</style>
