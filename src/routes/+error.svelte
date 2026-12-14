<svelte:head>
	<title>Page Not Found — Ellen Holleman</title>
</svelte:head>

<div class="container">
	<section class="error-page">
		<span class="mono-label error-kicker">Error 404</span>
		<h1 class="error-title">Page not found</h1>
		<p>The page you are looking for does not exist or has moved.</p>
		<a href="/" class="btn btn-primary">Back to Home</a>
	</section>
</div>

<style>
	.error-page {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 62vh;
		text-align: center;
		gap: var(--space-md);
		padding: var(--space-3xl) 0;
	}

	.error-kicker {
		color: var(--md-outline);
	}

	.error-title {
		font-family: var(--font-display);
		font-size: var(--step-4);
		font-weight: 400;
		color: var(--md-on-surface);
	}

	.error-page p {
		font-size: var(--step-0);
		color: var(--md-on-surface-variant);
		margin-bottom: var(--space-md);
	}
</style>
