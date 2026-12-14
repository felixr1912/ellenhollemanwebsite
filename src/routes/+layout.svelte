<script>
	import { page } from '$app/state';
	import { onNavigate } from '$app/navigation';
	import { tick } from 'svelte';
	import { PUBLIC_NEWSLETTER_URL } from '$env/static/public';

	let { children, data } = $props();

	let navOpen = $state(false);
	let scrolled = $state(false);
	let scrollProgress = $state(0);
	let showProgress = $state(false);
	let darkMode = $state(false);

	// Footer inline newsletter state
	let nlSending = $state(false);
	let nlSent = $state(false);
	let nlError = $state('');

	const mobileNavItems = [
		{
			href: '/portfolio',
			label: 'Portfolio',
			subtitle: 'Paintings, mixed media, murals & portraits',
			match: (p) => p.startsWith('/portfolio')
		},
		{
			href: '/available',
			label: 'Available',
			subtitle: 'Original works ready for acquisition',
			match: (p) => p.startsWith('/available')
		},
		{
			href: '/archive',
			label: 'Archive',
			subtitle: 'Cultural & spatial works',
			match: (p) => p.startsWith('/archive')
		},
		{
			href: '/news',
			label: 'News',
			subtitle: 'Studio notes & updates',
			match: (p) => p.startsWith('/news')
		},
		{
			href: '/about',
			label: 'My story',
			subtitle: 'Biography & artist statement',
			match: (p) => p.startsWith('/about')
		},
		{
			href: '/calendar',
			label: 'Calendar',
			subtitle: 'Exhibitions & open studios',
			match: (p) => p.startsWith('/calendar')
		},
		{
			href: '/contact',
			label: 'Contact',
			subtitle: 'Inquiries & commissions',
			match: (p) => p.startsWith('/contact')
		}
	];

	onNavigate((navigation) => {
		if (typeof document === 'undefined' || !document.startViewTransition) return;
		if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	function toggleNav() {
		navOpen = !navOpen;
	}

	function closeNav() {
		navOpen = false;
	}

	function toggleDarkMode() {
		darkMode = !darkMode;
		if (typeof document !== 'undefined') {
			document.documentElement.classList.toggle('dark', darkMode);
			try {
				localStorage.setItem('theme', darkMode ? 'dark' : 'light');
			} catch {}
		}
	}

	async function handleFooterNewsletter(e) {
		e.preventDefault();
		nlSending = true;
		nlError = '';

		try {
			const formData = new FormData(e.target);
			await fetch(PUBLIC_NEWSLETTER_URL, {
				method: 'POST',
				body: formData,
				mode: 'no-cors'
			});
			nlSent = true;
		} catch (err) {
			nlError = 'Unable to subscribe right now. Please try again.';
			console.error('Newsletter error:', err);
		} finally {
			nlSending = false;
		}
	}

	// Sync dark mode state with DOM class & listen for live system preference changes
	$effect(() => {
		if (typeof document !== 'undefined') {
			darkMode = document.documentElement.classList.contains('dark');

			const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
			function onSystemChange(e) {
				const saved = localStorage.getItem('theme');
				if (!saved) {
					darkMode = e.matches;
					document.documentElement.classList.toggle('dark', darkMode);
				}
			}
			mediaQuery.addEventListener('change', onSystemChange);
			return () => mediaQuery.removeEventListener('change', onSystemChange);
		}
	});

	// Lock background scroll when mobile drawer is open
	$effect(() => {
		if (typeof document === 'undefined') return;
		if (navOpen) {
			const prevOverflow = document.body.style.overflow;
			document.body.style.overflow = 'hidden';
			return () => {
				document.body.style.overflow = prevOverflow;
			};
		}
	});

	function updateScrollMetrics() {
		if (typeof window === 'undefined') return;
		scrolled = window.scrollY > 20;
		const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
		showProgress = maxScroll > 240;
		scrollProgress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
	}

	$effect(() => {
		updateScrollMetrics();
		window.addEventListener('scroll', updateScrollMetrics, { passive: true });
		return () => window.removeEventListener('scroll', updateScrollMetrics);
	});

	$effect(() => {
		page.url.pathname;
		tick().then(() => updateScrollMetrics());
	});
</script>

<svelte:window
	onresize={updateScrollMetrics}
	onkeydown={(e) => {
		if (navOpen && e.key === 'Escape') closeNav();
	}}
/>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
</svelte:head>

<div class="app">
	<header class="header" class:scrolled>
		<div class="header-inner container">
			<a href="/" class="logo" onclick={closeNav}>
				<span class="logo-name">Ellen Holleman</span>
				<span class="logo-subtitle mono-label">visual artist</span>
			</a>

			<nav class="nav" aria-label="Main navigation">
				<ul class="nav-list">
					<li class="nav-item">
						<a href="/portfolio" class:active={page.url.pathname.startsWith('/portfolio')} onclick={closeNav}>Portfolio</a>
					</li>
					<li class="nav-item">
						<a href="/available" class:active={page.url.pathname.startsWith('/available')} onclick={closeNav}>Available</a>
					</li>
					<li class="nav-item">
						<a href="/archive" class:active={page.url.pathname.startsWith('/archive')} onclick={closeNav}>Archive</a>
					</li>
					<li class="nav-item">
						<a href="/news" class:active={page.url.pathname.startsWith('/news')} onclick={closeNav}>News</a>
					</li>
					<li class="nav-item">
						<a href="/about" class:active={page.url.pathname.startsWith('/about')} onclick={closeNav}>My story</a>
					</li>
					<li class="nav-item">
						<a href="/calendar" class:active={page.url.pathname.startsWith('/calendar')} onclick={closeNav}>Calendar</a>
					</li>
					<li class="nav-item">
						<a href="/contact" class:active={page.url.pathname.startsWith('/contact')} onclick={closeNav}>Contact</a>
					</li>
				</ul>

				<button class="dark-mode-toggle" onclick={toggleDarkMode} aria-label="Toggle dark mode">
					{#if darkMode}
						<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
					{:else}
						<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
					{/if}
				</button>
			</nav>
		</div>

		<div class="header-progress-track" class:visible={showProgress && scrolled} aria-hidden="true">
			<span class="header-progress-fill" style="transform: scaleX({scrollProgress});"></span>
		</div>
	</header>

	<button
		class="menu-toggle"
		class:active={navOpen}
		onclick={toggleNav}
		aria-label="Toggle menu"
		aria-expanded={navOpen}
	>
		<span class="bar-stack" aria-hidden="true">
			<span class="bar bar-long"></span>
			<span class="bar bar-short"></span>
		</span>
	</button>

	<!-- Full-screen Sharp Mobile Drawer -->
	<div class="mobile-overlay" class:open={navOpen} aria-hidden={!navOpen}>
		<div class="mobile-overlay-top">
			<a href="/" class="logo" onclick={closeNav}>
				<span class="logo-name">Ellen Holleman</span>
				<span class="logo-subtitle mono-label">visual artist</span>
			</a>
			<button class="mobile-close mono-label" onclick={closeNav} aria-label="Close menu">
				Close ✕
			</button>
		</div>

		<nav class="mobile-nav" aria-label="Mobile navigation">
			<ul class="mobile-nav-list">
				{#each mobileNavItems as item}
					{@const isActive = item.match(page.url.pathname)}
					<li class="mobile-nav-item">
						<a href={item.href} class:active={isActive} onclick={closeNav}>
							<span class="mobile-label-group">
								<span class="mobile-label">{item.label}</span>
								<span class="mobile-sub">{item.subtitle}</span>
							</span>
							<span class="mobile-arrow mono-label" aria-hidden="true">→</span>
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="mobile-overlay-footer">
			<button class="dark-mode-toggle-overlay mono-label" onclick={toggleDarkMode} aria-label="Toggle dark mode">
				{darkMode ? 'Light Mode' : 'Dark Mode'}
			</button>

			{#if data.siteSettings?.social_facebook || data.siteSettings?.social_instagram || data.siteSettings?.social_linkedin}
				<div class="mobile-socials">
					{#if data.siteSettings?.social_facebook}
						<a href={data.siteSettings.social_facebook} target="_blank" rel="noopener" aria-label="Facebook">Facebook</a>
					{/if}
					{#if data.siteSettings?.social_instagram}
						<a href={data.siteSettings.social_instagram} target="_blank" rel="noopener" aria-label="Instagram">Instagram</a>
					{/if}
					{#if data.siteSettings?.social_linkedin}
						<a href={data.siteSettings.social_linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">LinkedIn</a>
					{/if}
				</div>
			{/if}
		</div>
	</div>

	<main class="page-content" style="padding-top: 74px;">
		{@render children()}
	</main>

	<footer class="footer">
		<div class="footer-inner container">
			<div class="footer-brand">
				<a href="/" class="footer-wordmark">
					<span class="footer-wordmark-name">Ellen Holleman</span>
				</a>
			</div>

			<div class="footer-grid">

				<div class="footer-col">
					<h4 class="mono-label">Explore</h4>
					<ul>
						<li><a href="/portfolio">Portfolio</a></li>
						<li><a href="/available">Available Works</a></li>
						<li><a href="/archive">Archive</a></li>
						<li><a href="/about">About</a></li>
						<li><a href="/calendar">Calendar</a></li>
					</ul>
				</div>

				<div class="footer-col">
					<h4 class="mono-label">Information</h4>
					<ul>
						<li><a href="/terms-and-conditions">Terms &amp; Conditions</a></li>
						<li><a href="/privacy-policy">Privacy Policy</a></li>
						<li><a href="/copyright">Copyright</a></li>
						<li><a href="mailto:{data.siteSettings?.email || 'info@ellenholleman.nl'}">{data.siteSettings?.email || 'info@ellenholleman.nl'}</a></li>
					</ul>
					{#if data.siteSettings?.social_facebook || data.siteSettings?.social_instagram || data.siteSettings?.social_linkedin}
						<div class="social-links">
							{#if data.siteSettings?.social_instagram}
								<a href={data.siteSettings.social_instagram} target="_blank" rel="noopener">Instagram</a>
							{/if}
							{#if data.siteSettings?.social_facebook}
								<a href={data.siteSettings.social_facebook} target="_blank" rel="noopener">Facebook</a>
							{/if}
							{#if data.siteSettings?.social_linkedin}
								<a href={data.siteSettings.social_linkedin} target="_blank" rel="noopener">LinkedIn</a>
							{/if}
						</div>
					{/if}
				</div>

				<div class="footer-col footer-newsletter">
					<h4 class="mono-label">Newsletter</h4>
					{#if nlSent}
						<p class="nl-success">Thank you. You are subscribed to the newsletter.</p>
					{:else}
						<p class="nl-copy">Join my mailing list for early access to new paintings, exhibition news, and behind-the-scenes updates.</p>
						<form class="nl-form" onsubmit={handleFooterNewsletter}>
							<input type="hidden" name="a" value="ga0yzre3ec" />
							<input type="hidden" name="l" value="jgyzi3xu6m" />
							<input
								type="email"
								name="wg5PV9slKN"
								placeholder="Email address"
								aria-label="Email address for newsletter"
								required
							/>
							<input
								autocomplete="new-password"
								type="email"
								name="email"
								style="position:absolute;top:-9999px;left:-9999px;"
								tabindex="-1"
							/>
							<button type="submit" class="nl-submit mono-label" disabled={nlSending}>
								{nlSending ? '...' : 'Join'}
							</button>
						</form>
						{#if nlError}
							<p class="nl-error">{nlError}</p>
						{/if}
					{/if}
				</div>
			</div>

			<div class="footer-bottom">
				<p>&copy; {new Date().getFullYear()} Ellen Holleman Visual Artist. All rights reserved.</p>
				<a href="https://ferismarketing.com/" target="_blank" rel="noopener">Made by Feris</a>
			</div>
		</div>
	</footer>
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	/* ===== Flush Architectural Gallery Header ===== */
	.header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 100;
		width: 100%;
		background: color-mix(in srgb, var(--md-surface) 94%, transparent);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--md-outline-variant);
		border-radius: 0;
		transition:
			background-color var(--dur-base) var(--ease-gallery),
			border-color var(--dur-base) var(--ease-gallery);
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 74px;
	}

	.header-progress-track {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 1.5px;
		overflow: hidden;
		pointer-events: none;
		opacity: 0;
		transition: opacity var(--dur-fast) var(--ease-gallery);
	}

	.header-progress-track.visible {
		opacity: 1;
	}

	.header-progress-fill {
		display: block;
		width: 100%;
		height: 100%;
		transform-origin: left center;
		background: var(--md-on-surface);
		will-change: transform;
	}

	.logo {
		display: flex;
		align-items: baseline;
		gap: 0.65rem;
		text-decoration: none;
	}

	.logo:hover {
		opacity: 1;
	}

	.logo-name {
		font-family: var(--font-display);
		font-size: var(--step-2);
		font-weight: 400;
		color: var(--md-on-surface);
		letter-spacing: -0.02em;
	}

	.logo-subtitle {
		font-size: 0.68rem;
		color: var(--md-outline);
	}

	/* Navigation — Crisp Typographic Hairline Links */
	.nav {
		display: flex;
		align-items: center;
		gap: var(--space-lg);
	}

	.nav-list {
		display: flex;
		align-items: center;
		gap: clamp(0.95rem, 1.35vw, 1.45rem);
	}

	.nav-item > a {
		display: block;
		padding: 0.25rem 0;
		font-size: 0.84rem;
		font-weight: 400;
		color: var(--md-on-surface-variant);
		border-bottom: 1px solid transparent;
		transition:
			color var(--dur-fast) var(--ease-gallery),
			border-color var(--dur-fast) var(--ease-gallery);
		white-space: nowrap;
	}

	.nav-item > a:hover:not(.active) {
		color: var(--md-on-surface);
		opacity: 1;
	}

	.nav-item > a.active {
		color: var(--md-on-surface);
		border-bottom-color: var(--md-on-surface);
		font-weight: 600;
	}

	.dark-mode-toggle {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 34px;
		height: 34px;
		border: 1px solid var(--md-outline-variant);
		border-radius: 0;
		color: var(--md-on-surface-variant);
		background: transparent;
		transition:
			border-color var(--dur-fast) var(--ease-gallery),
			color var(--dur-fast) var(--ease-gallery);
		cursor: pointer;
		flex-shrink: 0;
	}

	.dark-mode-toggle:hover {
		border-color: var(--md-on-surface);
		color: var(--md-on-surface);
	}

	/* Mobile Trigger */
	.menu-toggle {
		display: none;
		z-index: 110;
	}

	.bar-stack {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 5px;
		width: 18px;
	}

	.bar {
		display: block;
		height: 1.5px;
		background: currentColor;
		transition: opacity var(--dur-fast) var(--ease-gallery);
	}

	.bar-long {
		width: 18px;
	}

	.bar-short {
		width: 12px;
	}

	@media (max-width: 1160px) {
		.logo-subtitle {
			display: none;
		}
	}

	@media (max-width: 1040px) {
		.menu-toggle {
			display: flex;
			position: fixed;
			top: 18px;
			right: var(--space-xl);
			z-index: 300;
			width: 38px;
			height: 38px;
			align-items: center;
			justify-content: center;
			border-radius: 0;
			background: var(--md-surface);
			border: 1px solid var(--md-outline-variant);
			color: var(--md-on-surface);
		}

		.menu-toggle.active {
			opacity: 0;
			pointer-events: none;
		}

		.nav {
			display: none;
		}
	}

	/* Full-Screen Sharp Mobile Drawer */
	.mobile-overlay {
		position: fixed;
		inset: 0;
		z-index: 200;
		background: var(--md-surface);
		border-radius: 0;
		display: flex;
		flex-direction: column;
		overflow-y: auto;
		visibility: hidden;
		pointer-events: none;
		opacity: 0;
		transition:
			opacity 260ms var(--ease-gallery),
			visibility 0s linear 260ms;
	}

	.mobile-overlay.open {
		opacity: 1;
		visibility: visible;
		pointer-events: auto;
		transition:
			opacity 260ms var(--ease-gallery),
			visibility 0s linear 0s;
	}

	@media (min-width: 1041px) {
		.mobile-overlay {
			display: none !important;
		}
	}

	.mobile-overlay-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 74px;
		padding: 0 var(--space-xl);
		border-bottom: 1px solid var(--md-outline-variant);
		flex-shrink: 0;
	}

	.mobile-close {
		padding: 0.45rem 0.85rem;
		border: 1px solid var(--md-outline-variant);
		color: var(--md-on-surface);
	}

	.mobile-nav {
		flex: 1;
		padding: var(--space-lg) var(--space-xl);
	}

	.mobile-nav-list {
		border-top: 1px solid var(--md-outline-variant);
	}

	.mobile-nav-item {
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.mobile-nav-item > a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-md);
		padding: 1rem 0;
		color: var(--md-on-surface);
	}

	.mobile-nav-item > a.active .mobile-label {
		font-style: italic;
		text-decoration: underline;
		text-underline-offset: 4px;
		text-decoration-thickness: 1px;
	}

	.mobile-label-group {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.mobile-label {
		font-family: var(--font-display);
		font-size: 1.55rem;
		font-weight: 400;
		line-height: 1.15;
	}

	.mobile-sub {
		font-size: 0.78rem;
		color: var(--md-on-surface-variant);
	}

	.mobile-arrow {
		color: var(--md-outline);
	}

	.mobile-overlay-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: var(--space-md);
		padding: var(--space-lg) var(--space-xl);
		border-top: 1px solid var(--md-outline-variant);
	}

	.dark-mode-toggle-overlay {
		padding: 0.5rem 0.9rem;
		border: 1px solid var(--md-outline-variant);
		color: var(--md-on-surface);
	}

	.mobile-socials {
		display: flex;
		gap: var(--space-md);
		font-size: 0.82rem;
		color: var(--md-on-surface-variant);
	}

	/* ===== Clean Architectural Footer ===== */
	.footer {
		margin-top: auto;
		background: var(--md-surface-container-low);
		border-top: 1px solid var(--md-outline-variant);
		border-radius: 0;
		padding: var(--space-4xl) 0 var(--space-2xl);
	}

	.footer-brand {
		padding-bottom: var(--space-xl);
		margin-bottom: var(--space-2xl);
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.footer-wordmark {
		display: inline-block;
		text-decoration: none;
	}

	.footer-grid {
		display: grid;
		grid-template-columns: 1fr 1.15fr 1.4fr;
		gap: var(--space-2xl);
		margin-bottom: var(--space-3xl);
	}

	.footer-wordmark-name {
		font-family: var(--font-display);
		font-size: var(--step-3);
		font-weight: 400;
		letter-spacing: -0.02em;
		line-height: 1.1;
		color: var(--md-on-surface);
	}

	.footer-col h4 {
		color: var(--md-outline);
		margin-bottom: var(--space-md);
	}

	.footer-col ul li {
		margin-bottom: var(--space-xs);
	}

	.footer-col a {
		font-size: var(--step--1);
		color: var(--md-on-surface-variant);
	}

	.footer-col a:hover {
		color: var(--md-on-surface);
		opacity: 1;
	}

	.social-links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-md);
		margin-top: var(--space-md);
		font-size: var(--step--1);
	}

	.nl-copy {
		font-size: var(--step--1);
		color: var(--md-on-surface-variant);
		margin-bottom: var(--space-md);
		line-height: 1.55;
	}

	.nl-form {
		position: relative;
		display: flex;
		align-items: stretch;
		gap: var(--space-sm);
	}

	.nl-form input[type='email'] {
		flex: 1;
		min-width: 0;
		padding: 0.65rem 0;
		border: none;
		border-bottom: 1px solid var(--md-on-surface);
		border-radius: 0;
		background: transparent;
		color: var(--md-on-surface);
		font-size: var(--step--1);
	}

	.nl-form input[type='email']:focus {
		outline: none;
	}

	.nl-form input[type='email']::placeholder {
		color: var(--md-outline);
	}

	.nl-submit {
		padding: 0.65rem 1.1rem;
		background: var(--md-on-surface);
		color: var(--md-surface);
		border: 1px solid var(--md-on-surface);
		flex-shrink: 0;
		transition: opacity var(--dur-fast) var(--ease-gallery);
	}

	.nl-submit:hover:not(:disabled) {
		opacity: 0.85;
	}

	.nl-success {
		font-size: var(--step--1);
		color: var(--md-on-surface);
		line-height: 1.55;
	}

	.nl-error {
		margin-top: var(--space-xs);
		font-size: 0.8rem;
		color: var(--cat-paintings);
	}

	.footer-bottom {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-sm);
		padding-top: var(--space-xl);
		border-top: 1px solid var(--md-outline-variant);
		font-size: var(--step--2);
		color: var(--md-outline);
	}

	@media (max-width: 960px) {
		.footer-grid {
			grid-template-columns: 1fr 1fr;
		}

		.footer-newsletter {
			grid-column: 1 / -1;
			max-width: 460px;
		}
	}

	@media (max-width: 768px) {
		.menu-toggle {
			right: var(--space-lg);
		}

		.mobile-overlay-top {
			padding: 0 var(--space-lg);
		}

		.mobile-nav,
		.mobile-overlay-footer {
			padding-left: var(--space-lg);
			padding-right: var(--space-lg);
		}
	}

	@media (max-width: 640px) {
		.header {
			backdrop-filter: none;
			-webkit-backdrop-filter: none;
			background: var(--md-surface);
		}

		.menu-toggle {
			right: 1.15rem;
		}

		.mobile-overlay-top {
			padding: 0 1.15rem;
		}

		.mobile-nav,
		.mobile-overlay-footer {
			padding-left: 1.15rem;
			padding-right: 1.15rem;
		}

		.footer {
			padding: var(--space-3xl) 0 var(--space-xl);
		}

		.footer-brand {
			padding-bottom: var(--space-lg);
			margin-bottom: var(--space-xl);
		}

		.footer-grid {
			grid-template-columns: 1fr;
			gap: var(--space-xl);
			margin-bottom: var(--space-2xl);
		}

		.footer-newsletter {
			grid-column: auto;
			max-width: none;
		}

		.footer-bottom {
			flex-direction: column;
			text-align: center;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.header-progress-track {
			transition: none;
		}
	}
</style>
