<script>
	import { assetUrl } from '$lib/directus';
	import { reveal } from '$lib/actions/reveal';

	/**
	 * @type {{ categories: Array<{ slug: string, title: string, image: string | { id: string, modified_on?: string } | null }>, basePath?: string }}
	 */
	let { categories = [], basePath = '/portfolio' } = $props();

	const markerVars = {
		'paintings': 'var(--cat-paintings)',
		'mixed-media': 'var(--cat-mixed-media)',
		'portraits': 'var(--cat-portraits)',
		'murals': 'var(--cat-murals)',
		'cultural-productions': 'var(--cat-cultural-productions)',
		'urban-activism': 'var(--cat-urban-activism)',
		'spatial-design': 'var(--cat-spatial-design)',
		'specials': 'var(--cat-specials)'
	};
</script>

<div class="category-grid">
	{#each categories as cat, i (cat.slug)}
		<a
			href="{basePath}/{cat.slug}"
			class="category-card"
			use:reveal={{ delay: i * 60 }}
		>
			<div class="category-image">
				{#if cat.image}
					<img
						src={assetUrl(cat.image, { width: '600', height: '600', fit: 'cover', quality: '80', format: 'webp' })}
						alt={cat.title}
						loading="lazy"
						draggable="false"
					/>
				{/if}
			</div>
			<div class="category-caption">
				<span class="cat-title-wrap">
					<span class="cat-marker" style="background-color: {markerVars[cat.slug] || 'var(--md-outline)'};" aria-hidden="true"></span>
					<h3>{cat.title}</h3>
				</span>
				<span class="mono-label cat-arrow" aria-hidden="true">→</span>
			</div>
		</a>
	{/each}
</div>

<style>
	.category-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
		gap: var(--space-xl);
		max-width: var(--max-width);
		margin: 0 auto;
	}

	.category-card {
		display: block;
		text-decoration: none;
		color: inherit;
	}

	.category-card:hover {
		opacity: 1;
	}

	.category-image {
		position: relative;
		aspect-ratio: 1;
		border-radius: 0;
		overflow: hidden;
		background: var(--md-surface-container-low);
		box-shadow: 0 12px 28px rgba(0, 0, 0, 0.06);
	}

	.category-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform var(--dur-slow) var(--ease-gallery);
	}

	.category-card:hover .category-image img {
		transform: scale(1.025);
	}

	.category-caption {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		padding-top: 0.8rem;
		padding-bottom: 0.45rem;
		border-bottom: 1px solid var(--md-outline-variant);
		transition: border-color var(--dur-fast) var(--ease-gallery);
	}

	.category-card:hover .category-caption {
		border-bottom-color: var(--md-on-surface);
	}

	.cat-title-wrap {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.category-caption h3 {
		font-family: var(--font-display);
		font-size: var(--step-1);
		font-weight: 400;
		margin: 0;
		color: var(--md-on-surface);
	}

	.cat-arrow {
		color: var(--md-outline);
		transition:
			transform var(--dur-fast) var(--ease-gallery),
			color var(--dur-fast) var(--ease-gallery);
	}

	.category-card:hover .cat-arrow {
		transform: translateX(3px);
		color: var(--md-on-surface);
	}

	@media (max-width: 600px) {
		.category-grid {
			grid-template-columns: 1fr;
		}

		.category-image {
			aspect-ratio: 4 / 3;
		}
	}
</style>
