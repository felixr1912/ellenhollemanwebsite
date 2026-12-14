<script>
	import ContactForm from '$lib/components/ContactForm.svelte';
	import NewsletterModal from '$lib/components/NewsletterModal.svelte';
	import SEO from '$lib/components/SEO.svelte';

	let { data } = $props();
	let showNewsletter = $state(false);
</script>

<svelte:head>
	<title>{data.pageTitles.contact} — {data.siteName}</title>
</svelte:head>

<SEO
	title="{data.pageTitles.contact} — {data.siteName}"
	description="Get in touch with Ellen Holleman for artwork inquiries, collaborations, or commissions."
/>

<div class="container">
	<section class="contact-section">
		<div class="contact-header">
			<h1 class="page-title">{data.pageTitles.contact}</h1>
			<p>Have a question about an artwork, want to arrange a studio visit, or discuss a commission? Send a message below.</p>
		</div>

		<div class="contact-body">
			<ContactForm />

			<div class="contact-aside">
				<div class="info-block">
					<h3 class="mono-label">Direct Contact</h3>
					<a href="mailto:{data.siteSettings?.email || 'info@ellenholleman.nl'}" class="info-link">
						{data.siteSettings?.email || 'info@ellenholleman.nl'}
					</a>
				</div>

				{#if data.siteSettings?.social_instagram || data.siteSettings?.social_facebook || data.siteSettings?.social_linkedin}
					<div class="info-block">
						<h3 class="mono-label">Follow</h3>
						<div class="social-row">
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
					</div>
				{/if}

				<button class="btn btn-outline newsletter-btn" onclick={() => showNewsletter = true}>
					Join Newsletter
				</button>
			</div>
		</div>
	</section>
</div>

<NewsletterModal bind:open={showNewsletter} />

<style>
	.contact-section {
		padding: var(--space-3xl) 0 var(--space-4xl);
		max-width: 960px;
		margin: 0 auto;
	}

	.contact-header {
		padding-bottom: var(--space-xl);
		margin-bottom: var(--space-2xl);
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.page-title {
		font-size: var(--step-5);
		margin-bottom: var(--space-xs);
	}

	.contact-header p {
		font-size: var(--step-0);
		color: var(--md-on-surface-variant);
		max-width: 52ch;
	}

	.contact-body {
		display: grid;
		grid-template-columns: 1.25fr 0.85fr;
		gap: var(--space-4xl);
		align-items: start;
	}

	.contact-aside {
		display: flex;
		flex-direction: column;
		gap: var(--space-xl);
		padding-left: var(--space-2xl);
		border-left: 1px solid var(--md-outline-variant);
	}

	.info-block {
		padding-bottom: var(--space-lg);
		border-bottom: 1px solid var(--md-outline-variant);
	}

	.info-block h3 {
		color: var(--md-outline);
		margin-bottom: var(--space-sm);
	}

	.info-link {
		font-size: var(--step-0);
		color: var(--md-on-surface);
	}

	.info-link:hover {
		text-decoration: underline;
		opacity: 1;
	}

	.social-row {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
	}

	.social-row a {
		font-size: var(--step--1);
		color: var(--md-on-surface-variant);
	}

	.social-row a:hover {
		color: var(--md-on-surface);
		opacity: 1;
	}

	.newsletter-btn {
		width: 100%;
		justify-content: center;
	}

	@media (max-width: 768px) {
		.contact-body {
			grid-template-columns: 1fr;
			gap: var(--space-2xl);
		}

		.contact-aside {
			padding-left: 0;
			padding-top: var(--space-xl);
			border-left: none;
			border-top: 1px solid var(--md-outline-variant);
		}
	}

	@media (max-width: 640px) {
		.contact-section {
			padding: var(--space-2xl) 0 var(--space-3xl);
		}
	}
</style>
