<script>
	/**
	 * Full-screen Minimalist Gallery Lightbox with zoom, pan, and auto-fading 0px chrome.
	 * @type {{
	 *   open?: boolean,
	 *   images?: string[],
	 *   initialIndex?: number,
	 *   title?: string,
	 *   onInquire?: (() => void) | null
	 * }}
	 */
	let {
		open = $bindable(false),
		images = [],
		initialIndex = 0,
		title = '',
		onInquire = null
	} = $props();

	let currentIndex = $state(0);
	let scale = $state(1);
	let panX = $state(0);
	let panY = $state(0);
	let dragging = $state(false);
	let chromeFaded = $state(false);
	let chromeHovered = $state(false);
	let fadeTimer = null;
	let dragStartX = 0;
	let dragStartY = 0;
	let startPanX = 0;
	let startPanY = 0;
	let swipeStartX = 0;
	let swipeStartY = 0;
	let swiping = false;
	let suppressNextBackdropClick = false;

	const ZOOM_STEPS = [1, 1.75, 2.5];

	function clearFadeTimer() {
		if (fadeTimer) {
			clearTimeout(fadeTimer);
			fadeTimer = null;
		}
	}

	function scheduleChromeFade() {
		clearFadeTimer();
		if (!open || chromeHovered) return;
		fadeTimer = setTimeout(() => {
			chromeFaded = true;
		}, 2500);
	}

	function wakeChrome() {
		chromeFaded = false;
		scheduleChromeFade();
	}

	function handleChromeEnter() {
		chromeHovered = true;
		chromeFaded = false;
		clearFadeTimer();
	}

	function handleChromeLeave() {
		chromeHovered = false;
		scheduleChromeFade();
	}

	$effect(() => {
		if (open) {
			currentIndex = Math.max(0, Math.min(initialIndex, Math.max(0, images.length - 1)));
			resetZoom();
			wakeChrome();
			return () => {
				clearFadeTimer();
				chromeFaded = false;
				chromeHovered = false;
			};
		}
	});

	$effect(() => {
		if (typeof document === 'undefined') return;
		if (open) {
			const prev = document.body.style.overflow;
			document.body.style.overflow = 'hidden';
			return () => {
				document.body.style.overflow = prev;
			};
		}
	});

	function resetZoom() {
		scale = 1;
		panX = 0;
		panY = 0;
	}

	function zoomIn() {
		const next = ZOOM_STEPS.find(z => z > scale);
		if (next) scale = next;
	}

	function zoomOut() {
		const prev = [...ZOOM_STEPS].reverse().find(z => z < scale);
		if (prev) {
			scale = prev;
			if (scale === 1) {
				panX = 0;
				panY = 0;
			}
		}
	}

	function toggleDoubleClickZoom() {
		if (scale > 1) {
			resetZoom();
		} else {
			scale = 2;
		}
	}

	function prevImage() {
		if (images.length <= 1) return;
		currentIndex = (currentIndex - 1 + images.length) % images.length;
		resetZoom();
	}

	function nextImage() {
		if (images.length <= 1) return;
		currentIndex = (currentIndex + 1) % images.length;
		resetZoom();
	}

	function close() {
		open = false;
	}

	function handleKeydown(e) {
		if (!open) return;
		wakeChrome();
		if (e.key === 'Escape') {
			e.preventDefault();
			close();
		} else if (e.key === 'ArrowLeft') {
			e.preventDefault();
			prevImage();
		} else if (e.key === 'ArrowRight') {
			e.preventDefault();
			nextImage();
		} else if (e.key === '+' || e.key === '=') {
			e.preventDefault();
			zoomIn();
		} else if (e.key === '-') {
			e.preventDefault();
			zoomOut();
		}
	}

	function onPointerDown(e) {
		if (scale > 1) {
			dragging = true;
			dragStartX = e.clientX;
			dragStartY = e.clientY;
			startPanX = panX;
			startPanY = panY;
			e.currentTarget.setPointerCapture?.(e.pointerId);
		} else if (images.length > 1) {
			swiping = true;
			swipeStartX = e.clientX;
			swipeStartY = e.clientY;
		}
	}

	function onPointerMove(e) {
		if (!dragging) return;
		panX = startPanX + (e.clientX - dragStartX);
		panY = startPanY + (e.clientY - dragStartY);
	}

	function onPointerUp(e) {
		if (swiping) {
			swiping = false;
			const dx = e.clientX - swipeStartX;
			const dy = e.clientY - swipeStartY;
			if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
				suppressNextBackdropClick = true;
				if (dx < 0) nextImage();
				else prevImage();
			}
		}
		dragging = false;
	}

	function onPointerCancel() {
		dragging = false;
		swiping = false;
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open && images.length > 0}
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div
		class="lightbox-backdrop"
		class:chrome-faded={chromeFaded}
		role="dialog"
		aria-modal="true"
		aria-label={title ? `${title} studio lightbox` : 'Artwork studio lightbox'}
		tabindex="-1"
		onpointermove={wakeChrome}
		onpointerdown={wakeChrome}
	>
		<button
			class="lightbox-close mono-label"
			onclick={close}
			onpointerenter={handleChromeEnter}
			onpointerleave={handleChromeLeave}
			aria-label="Close lightbox"
		>
			Close ✕
		</button>

		{#if title}
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div
				class="lightbox-header"
				onpointerenter={handleChromeEnter}
				onpointerleave={handleChromeLeave}
			>
				<span class="lightbox-title">{title}</span>
			</div>
		{/if}

		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			class="lightbox-stage"
			class:zoomed={scale > 1}
			class:dragging
			onpointerdown={onPointerDown}
			onpointermove={onPointerMove}
			onpointerup={onPointerUp}
			onpointercancel={onPointerCancel}
			ondblclick={toggleDoubleClickZoom}
			onclick={(e) => {
				if (suppressNextBackdropClick) {
					suppressNextBackdropClick = false;
					return;
				}
				if (e.target === e.currentTarget && scale === 1) close();
			}}
		>
			<img
				src={images[currentIndex]}
				alt="{title || 'Artwork'} - Full view {currentIndex + 1}"
				draggable="false"
				style="transform: translate({panX}px, {panY}px) scale({scale});"
			/>
		</div>

		<!-- Sharp Minimal Bottom Toolbar -->
		<div
			class="lightbox-toolbar"
			role="toolbar"
			aria-label="Lightbox controls"
			tabindex="-1"
			onpointerenter={handleChromeEnter}
			onpointerleave={handleChromeLeave}
		>
			{#if images.length > 1}
				<button class="tb-icon" onclick={prevImage} aria-label="Previous image">
					<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><polyline points="15 18 9 12 15 6"/></svg>
				</button>
				<span class="tb-count">{currentIndex + 1} / {images.length}</span>
				<button class="tb-icon" onclick={nextImage} aria-label="Next image">
					<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><polyline points="9 18 15 12 9 6"/></svg>
				</button>
				<span class="tb-divider" aria-hidden="true"></span>
			{/if}

			<button class="tb-icon" onclick={zoomOut} disabled={scale <= 1} aria-label="Zoom out">
				<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><line x1="6" y1="12" x2="18" y2="12"/></svg>
			</button>

			<button class="tb-zoom-readout" onclick={resetZoom} aria-label="Reset zoom to 100%">
				{Math.round(scale * 100)}%
			</button>

			<button class="tb-icon" onclick={zoomIn} disabled={scale >= 2.5} aria-label="Zoom in">
				<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><line x1="12" y1="6" x2="12" y2="18"/><line x1="6" y1="12" x2="18" y2="12"/></svg>
			</button>

			{#if onInquire}
				<span class="tb-divider" aria-hidden="true"></span>
				<button class="tb-inquire mono-label" onclick={onInquire}>
					Inquire
				</button>
			{/if}
		</div>
	</div>
{/if}

<style>
	.lightbox-backdrop {
		position: fixed;
		inset: 0;
		z-index: 500;
		background: var(--md-surface);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: var(--space-xl);
		animation: lbFadeIn 220ms var(--ease-gallery);
	}

	@keyframes lbFadeIn {
		from { opacity: 0; }
		to { opacity: 1; }
	}

	.lightbox-close {
		position: fixed;
		top: var(--space-lg);
		right: var(--space-lg);
		z-index: 510;
		padding: 0.45rem 0.9rem;
		border-radius: 0;
		background: var(--md-surface);
		border: 1px solid var(--md-outline-variant);
		color: var(--md-on-surface);
		transition:
			opacity 400ms var(--ease-gallery),
			border-color var(--dur-fast) var(--ease-gallery);
	}

	.lightbox-close:hover {
		border-color: var(--md-on-surface);
	}

	.lightbox-header {
		position: fixed;
		top: var(--space-lg);
		left: var(--space-lg);
		z-index: 510;
		max-width: calc(100vw - 140px);
		padding: 0.45rem 0;
		border-radius: 0;
		background: transparent;
		transition: opacity 400ms var(--ease-gallery);
	}

	.lightbox-title {
		font-family: var(--font-display);
		font-size: var(--step-0);
		font-weight: 400;
		color: var(--md-on-surface);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		display: block;
	}

	.lightbox-stage {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		touch-action: none;
		cursor: zoom-in;
	}

	.lightbox-stage.zoomed {
		cursor: grab;
	}

	.lightbox-stage.dragging {
		cursor: grabbing;
	}

	.lightbox-stage img {
		max-width: min(90vw, 1280px);
		max-height: 78vh;
		object-fit: contain;
		border-radius: 0;
		box-shadow: 0 22px 54px rgba(0, 0, 0, 0.16);
		transition: transform 280ms var(--ease-gallery);
		will-change: transform;
	}

	.lightbox-stage.dragging img {
		transition: none;
	}

	.lightbox-toolbar {
		position: fixed;
		bottom: var(--space-lg);
		left: 50%;
		transform: translateX(-50%);
		z-index: 510;
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.35rem 0.5rem;
		background: var(--md-surface);
		border: 1px solid var(--md-outline-variant);
		border-radius: 0;
		box-shadow: 0 10px 28px rgba(0, 0, 0, 0.1);
		max-width: calc(100vw - 2rem);
		overflow-x: auto;
		scrollbar-width: none;
		transition: opacity 400ms var(--ease-gallery);
	}

	.lightbox-toolbar::-webkit-scrollbar {
		display: none;
	}

	.lightbox-backdrop.chrome-faded .lightbox-close,
	.lightbox-backdrop.chrome-faded .lightbox-header,
	.lightbox-backdrop.chrome-faded .lightbox-toolbar {
		opacity: 0;
		pointer-events: none;
	}

	.tb-icon {
		width: 34px;
		height: 34px;
		border-radius: 0;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		color: var(--md-on-surface);
		background: transparent;
		transition: background-color var(--dur-fast) var(--ease-gallery);
	}

	.tb-icon:hover:not(:disabled) {
		background: var(--md-surface-container-high);
	}

	.tb-icon:disabled {
		opacity: 0.3;
		cursor: not-allowed;
	}

	.tb-count,
	.tb-zoom-readout {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 500;
		color: var(--md-on-surface-variant);
		padding: 0.25rem 0.5rem;
		border-radius: 0;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}

	.tb-zoom-readout:hover {
		background: var(--md-surface-container-high);
		color: var(--md-on-surface);
	}

	.tb-divider {
		width: 1px;
		height: 18px;
		background: var(--md-outline-variant);
		margin: 0 0.2rem;
		flex-shrink: 0;
	}

	.tb-inquire {
		padding: 0.45rem 1rem;
		border-radius: 0;
		background: var(--md-primary);
		color: var(--md-on-primary);
		font-size: 0.72rem;
		white-space: nowrap;
		flex-shrink: 0;
		transition: opacity var(--dur-fast) var(--ease-gallery);
	}

	.tb-inquire:hover {
		opacity: 0.86;
	}

	@media (max-width: 640px) {
		.lightbox-backdrop {
			padding: var(--space-md);
		}

		.lightbox-close {
			top: var(--space-md);
			right: var(--space-md);
		}

		.lightbox-header {
			top: var(--space-md);
			left: var(--space-md);
			max-width: calc(100vw - 125px);
		}

		.lightbox-stage img {
			max-width: 94vw;
			max-height: 74vh;
		}

		.lightbox-toolbar {
			bottom: var(--space-md);
			gap: 0.15rem;
			padding: 0.28rem 0.35rem;
			max-width: calc(100vw - 1.5rem);
		}

		.tb-icon {
			width: 32px;
			height: 32px;
		}

		.tb-count,
		.tb-zoom-readout {
			font-size: 0.68rem;
			padding: 0.2rem 0.35rem;
		}

		.tb-divider {
			margin: 0 0.1rem;
		}

		.tb-inquire {
			padding: 0.4rem 0.7rem;
			font-size: 0.68rem;
		}
	}

	@media (max-width: 400px) {
		.tb-zoom-readout {
			display: none;
		}

		.tb-icon {
			width: 30px;
			height: 30px;
		}

		.tb-inquire {
			padding: 0.38rem 0.6rem;
			font-size: 0.66rem;
		}
	}
</style>
