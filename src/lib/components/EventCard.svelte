<script>
	import { assetUrl } from '$lib/directus';
	import { reveal } from '$lib/actions/reveal';

	/**
	 * @type {{ event: object, upcoming?: boolean, happeningNow?: boolean }}
	 */
	let { event, upcoming = false, happeningNow = false } = $props();

	let imageUrl = $derived(event.image
		? assetUrl(event.image, { width: '600', quality: '80', format: 'webp' })
		: '');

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
			<p class="event-text">{event.info}</p>
		{/if}

		{#if event.link}
			<a href={event.link} target="_blank" rel="noopener" class="event-link mono-label">
				{event.link_text || 'Exhibition Details'} →
			</a>
		{/if}
	</div>

	{#if event.video || imageUrl}
		<div class="event-media">
			{#if event.video}
				<div class="event-video">
					{@html event.video}
				</div>
			{:else if imageUrl}
				<img src={imageUrl} alt={event.title} loading="lazy" draggable="false" />
			{/if}
		</div>
	{/if}
</article>

<style>
	.event-row {
		display: grid;
		grid-template-columns: 220px 1fr 240px;
		gap: var(--space-2xl);
		padding: var(--space-2xl) 0;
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

	.event-link {
		display: inline-block;
		width: fit-content;
		margin-top: var(--space-sm);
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
		border-radius: 0;
		overflow: hidden;
		aspect-ratio: 4 / 3;
		background: var(--md-surface-container-low);
	}

	.event-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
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
			gap: var(--space-md);
		}

		.event-media {
			max-width: 360px;
		}
	}
</style>
