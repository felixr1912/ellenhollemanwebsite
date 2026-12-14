<script>
	/**
	 * Minimalist gallery carousel — sharp 0px edges, calm crossfade, clean mono counter.
	 * @type {{
	 *   images: string[],
	 *   thumbnails?: string[],
	 *   alt?: string,
	 *   autoplay?: boolean,
	 *   interval?: number,
	 *   showThumbnails?: boolean,
	 *   expressive?: boolean,
	 *   onSlideChange?: ((index: number, src: string) => void) | null,
	 *   onImageClick?: ((index: number) => void) | null
	 * }}
	 */
	let {
		images = [],
		thumbnails = [],
		alt = '',
		autoplay = true,
		interval = 5000,
		showThumbnails = false,
		expressive = false,
		onSlideChange = null,
		onImageClick = null
	} = $props();

	let trackIndex = $state(0);
	let paused = $state(false);
	let timer = null;
	let thumbnailsEl = $state(null);
	let swipeStartX = 0;
	let swipePointerActive = false;

	let realIndex = $derived(images.length > 0 ? trackIndex % images.length : 0);

	function next() {
		if (images.length <= 1) return;
		trackIndex = (trackIndex + 1) % images.length;
		resetTimer();
	}

	function prev() {
		if (images.length <= 1) return;
		trackIndex = (trackIndex - 1 + images.length) % images.length;
		resetTimer();
	}

	function goTo(targetRealIndex) {
		if (images.length <= 1 || targetRealIndex === realIndex) return;
		trackIndex = targetRealIndex;
		resetTimer();
	}

	function togglePause() {
		paused = !paused;
		resetTimer();
	}

	function resetTimer() {
		if (timer) {
			clearInterval(timer);
			timer = null;
		}
		if (autoplay && !paused && images.length > 1) {
			timer = setInterval(next, interval);
		}
	}

	function handleStagePointerDown(e) {
		if (e.target.closest('button')) return;
		swipePointerActive = true;
		swipeStartX = e.clientX;
	}

	function handleStagePointerUp(e) {
		if (!swipePointerActive) return;
		swipePointerActive = false;
		const dx = e.clientX - swipeStartX;
		if (dx < -45) next();
		else if (dx > 45) prev();
	}

	$effect(() => {
		if (onSlideChange && images[realIndex]) {
			onSlideChange(realIndex, images[realIndex]);
		}
	});

	function smoothScrollTo(container, target, duration = 420) {
		const containerRect = container.getBoundingClientRect();
		const targetRect = target.getBoundingClientRect();
		const targetCenter = targetRect.left + targetRect.width / 2 - containerRect.left;
		const containerCenter = containerRect.width / 2;
		const scrollTarget = container.scrollLeft + targetCenter - containerCenter;
		const startScroll = container.scrollLeft;
		const distance = scrollTarget - startScroll;
		const startTime = performance.now();

		function easeOutCubic(t) {
			return 1 - Math.pow(1 - t, 3);
		}

		function step(currentTime) {
			const elapsed = currentTime - startTime;
			const progress = Math.min(elapsed / duration, 1);
			container.scrollLeft = startScroll + distance * easeOutCubic(progress);
			if (progress < 1) {
				requestAnimationFrame(step);
			}
		}
		requestAnimationFrame(step);
	}

	$effect(() => {
		if (thumbnailsEl) {
			const activeThumb = thumbnailsEl.children[realIndex];
			if (activeThumb) {
				smoothScrollTo(thumbnailsEl, activeThumb, 420);
			}
		}
	});

	$effect(() => {
		if (timer) {
			clearInterval(timer);
			timer = null;
		}
		if (autoplay && !paused && images.length > 1) {
			timer = setInterval(next, interval);
		}
		return () => {
			if (timer) {
				clearInterval(timer);
				timer = null;
			}
		};
	});
</script>

{#if images.length === 1}
	<div class="carousel-wrapper">
		<div class="carousel single" role="region" aria-label="Image">
			{#if onImageClick}
				<button
					type="button"
					class="single-image clickable"
					onclick={() => onImageClick(0)}
					aria-label="Inspect full-screen image"
				>
					<img
						src={images[0]}
						alt="{alt} - Image 1"
						loading="eager"
						draggable="false"
					/>
				</button>
			{:else}
				<div class="single-image">
					<img
						src={images[0]}
						alt="{alt} - Image 1"
						loading="eager"
						draggable="false"
					/>
				</div>
			{/if}
		</div>
	</div>
{:else if images.length > 1 && expressive}
	<!-- Minimalist Full-Width Architectural Hero Showcase -->
	<div class="carousel-wrapper">
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			class="hero-stage"
			role="region"
			aria-label="Featured artwork carousel"
			onpointerdown={handleStagePointerDown}
			onpointerup={handleStagePointerUp}
			onpointercancel={() => (swipePointerActive = false)}
		>
			{#each images as src, i (src + i)}
				<div class="slide" class:active={i === realIndex}>
					<img
						{src}
						alt="{alt} - Image {i + 1}"
						loading={i < 2 ? 'eager' : 'lazy'}
						draggable="false"
					/>
				</div>
			{/each}
		</div>

		<!-- Clean Hairline Control Bar Beneath Hero -->
		<div class="hero-bar">
			<div class="hero-meta">
				<span class="mono-label hero-counter">
					{String(realIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
				</span>
				{#if autoplay}
					<button
						type="button"
						class="hero-pause mono-label"
						onclick={togglePause}
						aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
					>
						{paused ? 'Play' : 'Pause'}
					</button>
				{/if}
			</div>

			<div class="hero-nav">
				<button type="button" class="hero-nav-btn mono-label" onclick={prev} aria-label="Previous image">
					← Prev
				</button>
				<button type="button" class="hero-nav-btn mono-label" onclick={next} aria-label="Next image">
					Next →
				</button>
			</div>
		</div>
	</div>
{:else if images.length > 1}
	<!-- Standard Sharp Gallery Carousel -->
	<div class="carousel-wrapper">
		<div class="carousel" role="region" aria-label="Image carousel">
			{#if onImageClick}
				<!-- svelte-ignore a11y_click_events_have_key_events -->
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<div
					class="carousel-viewport clickable"
					onclick={() => onImageClick(realIndex)}
					title="Click to inspect artwork"
				>
					{#each images as src, i}
						<div class="slide" class:active={i === realIndex}>
							<img
								{src}
								alt="{alt} - Image {i + 1}"
								loading={i === 0 ? 'eager' : 'lazy'}
								draggable="false"
							/>
						</div>
					{/each}
				</div>
			{:else}
				<div class="carousel-viewport">
					{#each images as src, i}
						<div class="slide" class:active={i === realIndex}>
							<img
								{src}
								alt="{alt} - Image {i + 1}"
								loading={i === 0 ? 'eager' : 'lazy'}
								draggable="false"
							/>
						</div>
					{/each}
				</div>
			{/if}

			<button class="carousel-btn prev" onclick={prev} aria-label="Previous image">
				<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square">
					<polyline points="15 18 9 12 15 6" />
				</svg>
			</button>
			<button class="carousel-btn next" onclick={next} aria-label="Next image">
				<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square">
					<polyline points="9 18 15 12 9 6" />
				</svg>
			</button>

			<div class="carousel-counter mono-label">
				{String(realIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
			</div>
		</div>

		{#if showThumbnails && thumbnails.length > 1}
			<div class="carousel-thumbnails" bind:this={thumbnailsEl}>
				{#each thumbnails as thumb, i}
					<button
						class="thumbnail"
						class:active={i === realIndex}
						onclick={() => goTo(i)}
						aria-label="View image {i + 1}"
					>
						<img src={thumb} alt="{alt} - Thumbnail {i + 1}" draggable="false" />
					</button>
				{/each}
			</div>
		{/if}
	</div>
{/if}

<style>
	.carousel-wrapper {
		display: flex;
		flex-direction: column;
		gap: 0;
		max-width: 100%;
		overflow: hidden;
	}

	/* ==========================================================
	   Minimalist Hero Showcase
	   ========================================================== */
	.hero-stage {
		position: relative;
		width: 100%;
		aspect-ratio: 16 / 9;
		min-height: 240px;
		max-height: min(640px, calc(100svh - 150px));
		overflow: hidden;
		border-radius: 0;
		background: var(--md-surface-container-low);
		touch-action: pan-y;
	}

	.hero-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-md);
		padding: 0.9rem 0;
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.hero-meta {
		display: flex;
		align-items: center;
		gap: var(--space-lg);
	}

	.hero-counter {
		color: var(--md-on-surface);
	}

	.hero-pause {
		color: var(--md-outline);
		transition: color var(--dur-fast) var(--ease-gallery);
	}

	.hero-pause:hover {
		color: var(--md-on-surface);
	}

	.hero-nav {
		display: flex;
		align-items: center;
		gap: var(--space-lg);
	}

	.hero-nav-btn {
		color: var(--md-on-surface-variant);
		padding: 0.2rem 0;
		border-bottom: 1px solid transparent;
		transition:
			color var(--dur-fast) var(--ease-gallery),
			border-color var(--dur-fast) var(--ease-gallery);
	}

	.hero-nav-btn:hover {
		color: var(--md-on-surface);
		border-bottom-color: var(--md-on-surface);
	}

	/* ==========================================================
	   Standard Sharp Gallery Carousel
	   ========================================================== */
	.carousel {
		position: relative;
		width: 100%;
		max-width: 100%;
		border-radius: 0;
		overflow: hidden;
		background: var(--md-surface-container-low);
	}

	.single-image {
		width: 100%;
		display: block;
		padding: 0;
	}

	.single-image.clickable,
	.carousel-viewport.clickable {
		cursor: zoom-in;
	}

	.single-image img {
		width: 100%;
		height: auto;
		display: block;
		object-fit: cover;
	}

	.carousel-viewport {
		position: relative;
		width: 100%;
		height: 100%;
		aspect-ratio: 4 / 3;
		min-height: 200px;
	}

	.slide {
		position: absolute;
		inset: 0;
		opacity: 0;
		transition: opacity 640ms var(--ease-gallery);
	}

	.slide.active {
		opacity: 1;
		z-index: 1;
	}

	.slide img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.carousel-btn {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		z-index: 2;
		background: color-mix(in srgb, var(--md-surface) 90%, transparent);
		border: 1px solid var(--md-outline-variant);
		border-radius: 0;
		width: 42px;
		height: 42px;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		color: var(--md-on-surface);
		transition:
			background-color var(--dur-fast) var(--ease-gallery),
			border-color var(--dur-fast) var(--ease-gallery);
	}

	.carousel-btn:hover {
		background: var(--md-surface);
		border-color: var(--md-on-surface);
	}

	.carousel-btn.prev {
		left: var(--space-md);
	}

	.carousel-btn.next {
		right: var(--space-md);
	}

	.carousel-counter {
		position: absolute;
		right: var(--space-md);
		bottom: var(--space-md);
		z-index: 2;
		padding: 0.3rem 0.6rem;
		background: color-mix(in srgb, var(--md-surface) 90%, transparent);
		border: 1px solid var(--md-outline-variant);
		color: var(--md-on-surface);
		font-size: 0.68rem;
	}

	/* Thumbnail strip */
	.carousel-thumbnails {
		display: flex;
		gap: var(--space-sm);
		overflow-x: auto;
		max-width: 100%;
		padding-top: var(--space-sm);
		padding-bottom: var(--space-xs);
		scroll-behavior: smooth;
		-webkit-overflow-scrolling: touch;
	}

	.carousel-thumbnails::-webkit-scrollbar {
		height: 0;
	}

	.thumbnail {
		flex-shrink: 0;
		width: 88px;
		height: 68px;
		border-radius: 0;
		overflow: hidden;
		cursor: pointer;
		border: 1px solid transparent;
		opacity: 0.52;
		transition:
			opacity var(--dur-fast) var(--ease-gallery),
			border-color var(--dur-fast) var(--ease-gallery);
		padding: 0;
		background: var(--md-surface-container);
	}

	.thumbnail.active {
		opacity: 1;
		border-color: var(--md-on-surface);
	}

	.thumbnail:hover {
		opacity: 0.85;
	}

	.thumbnail img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	@media (max-width: 768px) {
		.hero-stage {
			aspect-ratio: 16 / 10;
			max-height: min(420px, calc(100svh - 160px));
		}

		.carousel-btn {
			width: 36px;
			height: 36px;
		}

		.thumbnail {
			width: 68px;
			height: 52px;
		}
	}
</style>
