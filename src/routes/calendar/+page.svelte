<script>
	import EventCard from '$lib/components/EventCard.svelte';
	import NewsletterStrip from '$lib/components/NewsletterStrip.svelte';
	import SEO from '$lib/components/SEO.svelte';

	let { data } = $props();

	let activeFilter = $state('all');

	const today = new Date();
	today.setHours(0, 0, 0, 0);

	function isHappening(event) {
		if (!event.date) return false;
		const start = new Date(event.date);
		start.setHours(0, 0, 0, 0);
		const end = event.end_date ? new Date(event.end_date) : new Date(event.date);
		end.setHours(23, 59, 59, 999);
		return today >= start && today <= end;
	}

	function isUpcoming(event) {
		if (!event.date) return false;
		if (isHappening(event)) return false;
		const start = new Date(event.date);
		return start > today;
	}

	function isPast(event) {
		if (!event.date) return false;
		const end = event.end_date ? new Date(event.end_date) : new Date(event.date);
		end.setHours(23, 59, 59, 999);
		return end < today;
	}

	function sortDate(event) {
		return new Date(event.end_date || event.date);
	}

	let sortedEvents = $derived(
		[...data.events].sort((a, b) => sortDate(b) - sortDate(a))
	);

	let happeningCount = $derived(sortedEvents.filter(e => isHappening(e)).length);
	let upcomingCount = $derived(sortedEvents.filter(e => isUpcoming(e)).length);
	let pastCount = $derived(sortedEvents.filter(e => isPast(e)).length);

	let filteredEvents = $derived.by(() => {
		if (activeFilter === 'happening') return sortedEvents.filter(e => isHappening(e));
		if (activeFilter === 'upcoming') return sortedEvents.filter(e => isUpcoming(e));
		if (activeFilter === 'past') return sortedEvents.filter(e => isPast(e));
		return sortedEvents;
	});
</script>

<svelte:head>
	<title>{data.pageTitles.calendar} — {data.siteName}</title>
</svelte:head>

<SEO
	title="{data.pageTitles.calendar} — {data.siteName}"
	description="Upcoming and past exhibitions, open studios, and events by Ellen Holleman, visual artist."
/>

<div class="container">
	<section class="calendar-section">
		<div class="calendar-header">
			<h1 class="page-title">{data.pageTitles.calendar}</h1>
			<p class="page-subtitle">Current, upcoming, and past exhibitions</p>
		</div>

		<!-- Hairline Filter Tabs -->
		<div class="filter-pills">
			<button class="m3-chip" class:active={activeFilter === 'all'} onclick={() => activeFilter = 'all'}>
				All Events <span class="chip-count">{sortedEvents.length}</span>
			</button>
			{#if happeningCount > 0}
				<button class="m3-chip happening" class:active={activeFilter === 'happening'} onclick={() => activeFilter = 'happening'}>
					<span class="cat-marker" style="background-color: var(--cat-paintings);" aria-hidden="true"></span>
					On View <span class="chip-count">{happeningCount}</span>
				</button>
			{/if}
			<button class="m3-chip" class:active={activeFilter === 'upcoming'} onclick={() => activeFilter = 'upcoming'}>
				Upcoming <span class="chip-count">{upcomingCount}</span>
			</button>
			<button class="m3-chip" class:active={activeFilter === 'past'} onclick={() => activeFilter = 'past'}>
				Past <span class="chip-count">{pastCount}</span>
			</button>
		</div>

		<!-- Horizontal Exhibition Ledger -->
		{#if filteredEvents.length > 0}
			<div class="events-list">
				{#each filteredEvents as event (event.id || event.title)}
					<EventCard {event} upcoming={isUpcoming(event)} happeningNow={isHappening(event)} />
				{/each}
			</div>
		{:else}
			<p class="empty-state">No events to show. Check back soon.</p>
		{/if}

		<NewsletterStrip
			heading="Exhibition invitations"
			copy="Receive a quiet note before upcoming exhibitions and other events"
		/>
	</section>
</div>

<style>
	.calendar-section {
		padding: var(--space-3xl) 0 var(--space-4xl);
	}

	.calendar-header {
		padding-bottom: var(--space-xl);
		border-bottom: 1px solid var(--md-outline-variant);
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

	.filter-pills {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm) var(--space-lg);
		padding: var(--space-md) 0;
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.chip-count {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--md-outline);
		font-variant-numeric: tabular-nums;
	}

	.events-list {
		display: flex;
		flex-direction: column;
	}

	.empty-state {
		text-align: center;
		color: var(--md-outline);
		font-size: var(--step-0);
		padding: var(--space-4xl) 0;
	}

	@media (max-width: 640px) {
		.calendar-section {
			padding: var(--space-2xl) 0 var(--space-3xl);
		}
	}
</style>
