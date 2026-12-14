<script>
	import { assetUrl } from '$lib/directus';
	import { reveal } from '$lib/actions/reveal';

	/**
	 * @type {{ event: object, upcoming?: boolean, happeningNow?: boolean }}
	 */
	let { event, upcoming = false, happeningNow = false } = $props();

	let imgWidth = $derived(typeof event.image === 'object' ? Number(event.image?.width) || 0 : 0);
	let imgHeight = $derived(typeof event.image === 'object' ? Number(event.image?.height) || 0 : 0);
	let isTooSmall = $derived((imgWidth > 0 && imgWidth < 180) || (imgHeight > 0 && imgHeight < 120));
	let requestWidth = $derived(imgWidth > 0 ? String(Math.min(imgWidth, 480)) : '480');

	let imageUrl = $derived(
		event.image && !isTooSmall
			? assetUrl(event.image, { width: requestWidth, quality: '85', format: 'webp' })
			: ''
	);

	let imgMaxStyle = $derived(
		imgWidth > 0 && imgHeight > 0
			? `max-width: min(100%, ${imgWidth}px); max-height: min(100%, ${imgHeight}px);`
			: ''
	);

	let formattedDate = $derived(() => {
		if (!event.date) return '';
		const opts = { month: 'short', day: 'numeric', year: 'numeric' };
		const startStr = new Date(event.date).toLocaleDateString('en-US', opts).toUpperCase();
		if (event.end_date && event.end_date !== event.date) {
			const endStr = new Date(event.end_date).toLocaleDateString('en-US', opts).toUpperCase();
			return `${startStr} — ${endStr}`;
		}
		return startStr;
	});

	let formattedTime = $derived(() => {
		const parts = [];
		if (event.start_time) parts.push(event.start_time);
		if (event.end_time) parts.push(event.end_time);
		return parts.join(' – ');
	});

	let eventType = $derived(event.event_type || event.type || '');

	const MAX_WORDS = 28;
	let expanded = $state(false);

	let infoWords = $derived(
		event.info ? event.info.trim().split(/\s+/).filter(Boolean) : []
	);
	let isLongInfo = $derived(infoWords.length > MAX_WORDS);
	let visibleInfo = $derived(
		!isLongInfo || expanded
			? event.info
			: `${infoWords.slice(0, MAX_WORDS).join(' ')}…`
	);
</script>

<article class="event-row" use:reveal>
	<div class="event-status-col">
		<div class="status-line mono-label" class:on-view={happeningNow}>
			{#if happeningNow}
				<span class="cat-marker" style="background-color: var(--cat-paintings);" aria-hidden="true"></span>
				<span>On View</span>
			{:else if upcoming}
				<span>Upcoming</span>
			{:else}
				<span>Past</span>
			{/if}
			{#if eventType}
				<span class="type-sep">· {eventType}</span>
			{/if}
		</div>
		{#if formattedDate()}
			<div class="event-dates mono-label">{formattedDate()}</div>
		{/if}
		{#if formattedTime()}
			<div class="event-time mono-label">{formattedTime()}</div>
		{/if}
	</div>

	<div class="event-info">
		<h3 class="event-title">{event.title}</h3>

		{#if event.location}
			<p class="event-location mono-label">{event.location}</p>
		{/if}

		{#if event.info}
			<p class="event-text">{visibleInfo}</p>
		{/if}

		{#if isLongInfo || event.link}
			<div class="event-actions">
				{#if isLongInfo}
					<button
						type="button"
						class="read-more-btn mono-label"
						aria-expanded={expanded}
						onclick={() => (expanded = !expanded)}
					>
						{expanded ? 'Show less' : 'Read more'}
					</button>
				{/if}

				{#if event.link}
					<a href={event.link} target="_blank" rel="noopener" class="event-link mono-label">
						{event.link_text || 'Exhibition Details'} →
					</a>
				{/if}
			</div>
		{/if}
	</div>

	{#if event.video || imageUrl}
		<div class="event-media" class:is-video={Boolean(event.video)}>
			{#if event.video}
				<div class="event-video">
					{@html event.video}
				</div>
			{:else if imageUrl}
				<img src={imageUrl} alt={event.title} style={imgMaxStyle} loading="lazy" draggable="false" />
			{/if}
		</div>
	{/if}
</article>

<style>
	.event-row {
		display: grid;
		grid-template-columns: 220px 1fr 196px;
		gap: var(--space-2xl);
		padding: var(--space-2xl) 0;
		min-height: 224px;
		border-bottom: 1px solid var(--md-outline-variant);
		align-items: start;
	}

	.event-status-col {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.status-line {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.7rem;
		color: var(--md-outline);
	}

	.status-line.on-view {
		color: var(--md-on-surface);
	}

	.type-sep {
		color: var(--md-outline);
	}

	.event-dates {
		font-size: 0.74rem;
		color: var(--md-on-surface-variant);
		line-height: 1.45;
	}

	.event-time {
		font-size: 0.68rem;
		color: var(--md-outline);
	}

	.event-info {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.event-title {
		font-family: var(--font-display);
		font-size: var(--step-2);
		font-weight: 400;
		line-height: 1.2;
		color: var(--md-on-surface);
	}

	.event-location {
		font-size: 0.72rem;
		color: var(--md-outline);
	}

	.event-text {
		font-size: var(--step--1);
		color: var(--md-on-surface-variant);
		line-height: 1.7;
		margin-top: var(--space-xs);
		max-width: 60ch;
	}

	.event-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-md);
		margin-top: var(--space-sm);
	}

	.read-more-btn {
		padding: 0.2rem 0;
		font-size: 0.72rem;
		color: var(--md-on-surface-variant);
		border-bottom: 1px solid var(--md-outline-variant);
		cursor: pointer;
		transition:
			color var(--dur-fast) var(--ease-gallery),
			border-color var(--dur-fast) var(--ease-gallery);
	}

	.read-more-btn:hover {
		color: var(--md-on-surface);
		border-bottom-color: var(--md-on-surface);
	}

	.event-link {
		display: inline-block;
		width: fit-content;
		padding: 0.2rem 0;
		font-size: 0.72rem;
		color: var(--md-on-surface);
		border-bottom: 1px solid var(--md-on-surface);
		transition: opacity var(--dur-fast) var(--ease-gallery);
	}

	.event-link:hover {
		opacity: 0.7;
	}

	.event-media {
		align-self: center;
		justify-self: center;
		width: 100%;
		border-radius: 0;
		overflow: hidden;
		aspect-ratio: 4 / 3;
		background: var(--md-surface-container-low);
		border: 1px solid var(--md-outline-variant);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0.75rem;
	}

	.event-media.is-video {
		padding: 0;
		border: none;
	}

	.event-media img {
		width: auto;
		height: auto;
		max-width: 100%;
		max-height: 100%;
		object-fit: contain;
		display: block;
		box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
	}

	.event-video {
		width: 100%;
		height: 100%;
	}

	.event-video :global(iframe) {
		width: 100%;
		height: 100%;
		border: none;
	}

	@media (max-width: 900px) {
		.event-row {
			grid-template-columns: 1fr;
			min-height: 0;
			gap: var(--space-md);
		}

		.event-media {
			justify-self: center;
			max-width: 220px;
			width: 100%;
		}

		.event-media.is-video {
			max-width: 100%;
		}
	}
</style>
