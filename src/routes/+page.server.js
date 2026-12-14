import {
	getArtworks,
	getEvents,
	getHomepageSettings,
	getNewsItems
} from '$lib/directus';

export async function load() {
	const [homepageSettings, allArtworks, events, newsItems] = await Promise.all([
		getHomepageSettings(),
		getArtworks(),
		getEvents(),
		getNewsItems()
	]);

	// Carousel images: use CMS selection (direct file links), fallback to first 8 artworks
	let carouselFileIds = [];
	if (homepageSettings?.carousel_artworks?.length > 0) {
		carouselFileIds = homepageSettings.carousel_artworks
			.map((item) =>
				typeof item.directus_files_id === 'object'
					? item.directus_files_id?.id
					: item.directus_files_id
			)
			.filter(Boolean);
	}

	// Fallback: use first image from each of the first 8 artworks
	let carouselArtworks = [];
	if (carouselFileIds.length === 0) {
		carouselArtworks = allArtworks.slice(0, 8);
	}

	// Featured artwork: CMS selection -> explicit featured flag -> first available with image -> first with image
	const rawFeatured = Array.isArray(homepageSettings?.featured_artwork)
		? homepageSettings.featured_artwork[0]
		: homepageSettings?.featured_artwork;
	const featuredKey =
		typeof rawFeatured === 'object' && rawFeatured !== null
			? rawFeatured.artworks_id?.id ?? rawFeatured.artworks_id ?? rawFeatured.id ?? rawFeatured.slug
			: rawFeatured;
	const normalizedKey =
		featuredKey != null ? String(featuredKey).trim().toLowerCase() : null;

	const featuredArtwork =
		(normalizedKey
			? allArtworks.find(
					(a) =>
						String(a.id).toLowerCase() === normalizedKey ||
						a.slug?.toLowerCase() === normalizedKey ||
						a.title?.trim().toLowerCase() === normalizedKey
				)
			: null) ||
		allArtworks.find((a) => a.featured === true && a.images?.length > 0) ||
		allArtworks.find((a) => a.availability === 'available' && a.images?.length > 0) ||
		allArtworks.find((a) => a.images?.length > 0) ||
		allArtworks[0] ||
		null;

	// Featured exhibition for the home bento strip
	const today = new Date();
	today.setHours(0, 0, 0, 0);

	const happening = events.find((e) => {
		if (!e.date) return false;
		const start = new Date(e.date);
		start.setHours(0, 0, 0, 0);
		const end = e.end_date ? new Date(e.end_date) : new Date(e.date);
		end.setHours(23, 59, 59, 999);
		return today >= start && today <= end;
	});

	const upcoming = [...events]
		.filter((e) => e.date && new Date(e.date) > today)
		.sort((a, b) => new Date(a.date) - new Date(b.date))[0];

	const featuredEvent = happening || upcoming || events[0] || null;
	const featuredEventStatus = happening
		? 'On View Now'
		: upcoming
			? 'Next Exhibition'
			: 'Recent Exhibition';

	const latestNews = newsItems?.[0] || null;
	const availableCount = allArtworks.filter((a) => a.availability === 'available').length;

	return {
		carouselFileIds,
		carouselArtworks,
		featuredArtwork,
		featuredEvent,
		featuredEventStatus,
		latestNews,
		availableCount
	};
}
