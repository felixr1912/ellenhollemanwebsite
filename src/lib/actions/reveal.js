/**
 * Svelte action for scroll-triggered Material 3 Expressive spring reveals.
 * @param {HTMLElement} node
 * @param {{ delay?: number }} [params]
 */
export function reveal(node, params = {}) {
	const delay = params?.delay ?? 0;

	if (typeof window === 'undefined') return {};

	const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
	if (prefersReduced || typeof IntersectionObserver === 'undefined') {
		return {};
	}

	node.classList.add('m3-reveal');
	if (delay > 0) {
		node.style.transitionDelay = `${delay}ms`;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.classList.add('m3-revealed');
					observer.disconnect();
					break;
				}
			}
		},
		{
			threshold: 0.08,
			rootMargin: '0px 0px -24px 0px'
		}
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
