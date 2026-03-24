<script>
	import SEO from '$lib/components/SEO.svelte';
	import { assetUrl } from '$lib/directus';
	import { cubicInOut } from 'svelte/easing';

	let { data } = $props();

	let sortOrder = $state('newest');
	let hoveredIndex = $state(-1);

	let sortedItems = $derived(
		sortOrder === 'newest'
			? [...data.items].sort((a, b) => new Date(b.date_published || b.date_created) - new Date(a.date_published || a.date_created))
			: [...data.items].sort((a, b) => new Date(a.date_published || a.date_created) - new Date(b.date_published || b.date_created))
	);

	function formatDate(dateStr) {
		if (!dateStr) return '';
		return new Date(dateStr).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
	}

	function formatCategory(cat) {
		if (!cat) return '';
		return cat.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
	}

	function readTime(body) {
		if (!body) return '';
		const words = body.replace(/<[^>]*>/g, '').split(/\s+/).length;
		const mins = Math.max(1, Math.ceil(words / 200));
		return `${mins} min read`;
	}

	function toggleSort() {
		sortOrder = sortOrder === 'newest' ? 'oldest' : 'newest';
	}

	/** Image card flies in: opacity 0→1, scale 0.8→1, rotate -5→0 */
	function imgEnter(node) {
		return {
			duration: 400,
			easing: cubicInOut,
			css: (t) =>
				`opacity:${t};transform:translateY(-50%) scale(${0.8 + 0.2 * t}) rotate(${-5 * (1 - t)}deg);`
		};
	}

	/** Image card flies out: opacity 1→0, scale 1→0.8, rotate 0→5 */
	function imgExit(node) {
		return {
			duration: 280,
			easing: cubicInOut,
			css: (t) =>
				`opacity:${t};transform:translateY(-50%) scale(${0.8 + 0.2 * t}) rotate(${5 * (1 - t)}deg);`
		};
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
    			<h1 class="page-title"><em>{data.pageTitles.news}</em></h1>
					<p class="page-subtitle">Short blogs and publications</p>
    
	</div>

			<button class="sort-btn" onclick={toggleSort} aria-label="Toggle sort order">
				<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
					<line x1="3" y1="6" x2="21" y2="6"/>
					<line x1="3" y1="12" x2="14" y2="12"/>
					<line x1="3" y1="18" x2="8" y2="18"/>
				</svg>
				{sortOrder === 'newest' ? 'Newest first' : 'Oldest first'}
				<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
					{#if sortOrder === 'newest'}
						<polyline points="6 9 12 15 18 9"/>
					{:else}
						<polyline points="18 15 12 9 6 15"/>
					{/if}
				</svg>
			</button>
		</div>

		{#if sortedItems.length > 0}
			<ul class="news-list">
				{#each sortedItems as item, i (item.id || item.slug)}
				{@const firstImage = item.images?.[0]?.directus_files_id}
				{@const thumb = firstImage
					? assetUrl(firstImage, { width: '600', height: '450', fit: 'cover', quality: '80', format: 'webp' })
					: ''}
					<li class="news-item" style="--i:{i}">
						<a
							href="/news/{item.slug}"
							class="news-link"
							onmouseenter={() => (hoveredIndex = i)}
							onmouseleave={() => (hoveredIndex = -1)}
						>
							<!-- Hover image reveal — desktop only -->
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

							<!-- Index number -->
							<span class="news-num">{String(i + 1).padStart(2, '0')}</span>

							<!-- Title + meta -->
							<div class="news-content">
								<h2 class="news-title">{item.title}</h2>
								<div class="news-meta">
									{#if item.category}
										<span class="meta-tag">{formatCategory(item.category)}</span>
									{/if}
									{#if item.date_published || item.date_created}
										<span class="meta-date">{formatDate(item.date_published || item.date_created)}</span>
									{/if}
									{#if item.body}
										<span class="meta-read">{readTime(item.body)}</span>
									{/if}
								</div>
							</div>

							<!-- Arrow circle — desktop only -->
							<div class="news-arrow" aria-hidden="true">
								<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5">
									<path d="M5 12h14M12 5l7 7-7 7"/>
								</svg>
							</div>
						</a>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="empty-state">No posts yet — check back soon.</p>
		{/if}

	</section>
</div>

<style>
	/* ── Section ─────────────────────────────── */
	.news-section {
		padding: var(--space-3xl) 0 var(--space-4xl);
	}

	/* ── Header ──────────────────────────────── */
	.page-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-lg);
		margin-bottom: var(--space-2xl);
		flex-wrap: wrap;
	}

	.page-title {
		font-size: var(--step-5);
		font-weight: 600;
		margin-bottom: var(--space-xs);
	}
	

	.page-title em {
		font-style: normal;
		font-weight: 500;
	}
	
	.page-subtitle {
		font-size: var(--step-0);
		color: var(--color-text-secondary);
	}

	/* ── Sort button ─────────────────────────── */
	.sort-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.45em;
		padding: 0.4rem 1rem;
		font-size: 0.85rem;
		font-weight: 500;
		color: var(--color-text);
		border: 1px solid var(--glass-border);
		border-radius: 100px;
		background: var(--glass-bg);
		backdrop-filter: var(--glass-blur);
		-webkit-backdrop-filter: var(--glass-blur);
		cursor: pointer;
		transition: all var(--transition-fast);
		white-space: nowrap;
		flex-shrink: 0;
	}

	.sort-btn:hover {
		border-color: var(--color-accent);
	}

	/* ── List ────────────────────────────────── */
	.news-list {
		list-style: none;
		padding: 0;
		margin: 0;
		border-top: 1px solid var(--color-border-light);
	}

	/* Staggered row entrance */
	.news-item {
		border-bottom: 1px solid var(--color-border-light);
		opacity: 0;
		animation: rowIn 0.8s cubic-bezier(0.76, 0, 0.24, 1) forwards;
		animation-delay: calc(var(--i) * 0.08s);
	}

	@keyframes rowIn {
		from { opacity: 0; transform: translateX(-20px); }
		to   { opacity: 1; transform: translateX(0); }
	}

	/* ── Row link ────────────────────────────── */
	.news-link {
		position: relative;
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 1.5rem;
		padding: 3rem 0;
		text-decoration: none;
		color: inherit;
		cursor: pointer;
		overflow: hidden;
	}

	/* ── Hover image (desktop only) ──────────── */
	.hover-img {
		position: absolute;
		top: 50%;
		right: 5.5rem; /* sits just inside the arrow circle */
		transform: translateY(-50%);
		width: 300px;
		aspect-ratio: 4 / 3;
		border-radius: 1rem;
		overflow: hidden;
		z-index: 0;
		pointer-events: none;
	}

	.hover-img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	/* ── Index number ────────────────────────── */
	.news-num {
		font-size: 0.875rem;
		font-weight: 300;
		color: var(--color-text-muted);
		font-variant-numeric: tabular-nums;
		flex-shrink: 0;
		align-self: flex-start;
		margin-top: 0.6rem;
		min-width: 2.5rem;
		position: relative;
		z-index: 1;
	}

	@media (min-width: 640px) {
		.news-num {
			margin-top: 0.9rem;
			min-width: 3.5rem;
		}

		.news-link {
			gap: 3rem;
		}
	}

	/* ── Content block ───────────────────────── */
	.news-content {
		flex: 1;
		min-width: 0;
		position: relative;
		z-index: 1;
	}

	/* ── Title ───────────────────────────────── */
	.news-title {
		font-family: 'Poppins', sans-serif;
		font-size: clamp(1.75rem, 2.5vw + 0.75rem, 4rem);
		font-weight: 400;
		line-height: 1.1;
		letter-spacing: -0.02em;
		color: var(--color-text);
		transition:
			transform 500ms cubic-bezier(0.76, 0, 0.24, 1),
			color 500ms cubic-bezier(0.76, 0, 0.24, 1);
	}

	.news-link:hover .news-title {
		transform: translateX(2rem);
		color: var(--color-text-secondary);
	}

	/* ── Meta row ────────────────────────────── */
	.news-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
		margin-top: 1.25rem;
		font-size: 0.7rem;
		text-transform: uppercase;
		letter-spacing: 0.09em;
		font-weight: 500;
		color: var(--color-text-secondary);
		transition: transform 500ms cubic-bezier(0.76, 0, 0.24, 1);
	}

	.news-link:hover .news-meta {
		transform: translateX(2rem);
	}

	/* Category pill */
	.meta-tag {
		display: inline-flex;
		align-items: center;
		padding: 0.2rem 0.75rem;
		border-radius: 9999px;
		border: 1px solid var(--glass-border);
	}

	/* ── Arrow circle (desktop only) ─────────── */
	.news-arrow {
		flex-shrink: 0;
		width: 4rem;
		height: 4rem;
		border-radius: 50%;
		border: 1px solid var(--glass-border);
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--color-text);
		background: transparent;
		transition:
			background 500ms cubic-bezier(0.76, 0, 0.24, 1),
			color 500ms cubic-bezier(0.76, 0, 0.24, 1),
			border-color 500ms cubic-bezier(0.76, 0, 0.24, 1);
		position: relative;
		z-index: 10;
	}

	.news-link:hover .news-arrow {
		background: var(--color-text);
		color: var(--color-bg);
		border-color: var(--color-text);
	}

	/* ── Empty state ─────────────────────────── */
	.empty-state {
		text-align: center;
		color: var(--color-text-muted);
		font-size: var(--step-1);
		padding: var(--space-4xl) 0;
	}

	/* ── Mobile ──────────────────────────────── */
	@media (max-width: 767px) {
		.hover-img,
		.news-arrow {
			display: none;
		}

		.news-link {
			padding: 1.75rem 0;
			gap: 1rem;
		}

		.news-title {
			font-size: clamp(1.5rem, 5.5vw, 2.2rem);
		}

		.news-meta {
			margin-top: 0.75rem;
		}

		/* Disable slide on touch */
		.news-link:hover .news-title,
		.news-link:hover .news-meta {
			transform: none;
		}

		.page-header {
			align-items: flex-start;
			flex-direction: column;
		}
	}
</style>
