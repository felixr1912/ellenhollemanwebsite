<script>
	import { PUBLIC_NEWSLETTER_URL } from '$env/static/public';

	/**
	 * Quiet, hairline-ruled inline newsletter strip for high-intent pages.
	 * @type {{
	 *   kicker?: string,
	 *   heading?: string,
	 *   copy?: string,
	 *   compact?: boolean
	 * }}
	 */
	let {
		kicker = 'Newsletter',
		heading = 'Receive occasional studio letters',
		copy = 'Invitations to exhibitions and early previews of new works.',
		compact = false
	} = $props();

	let sending = $state(false);
	let sent = $state(false);
	let error = $state('');

	async function handleSubmit(e) {
		e.preventDefault();
		sending = true;
		error = '';

		try {
			const formData = new FormData(e.target);
			await fetch(PUBLIC_NEWSLETTER_URL, {
				method: 'POST',
				body: formData,
				mode: 'no-cors'
			});
			sent = true;
		} catch (err) {
			error = 'Unable to subscribe right now. Please try again.';
			console.error('Newsletter error:', err);
		} finally {
			sending = false;
		}
	}
</script>

<div class="newsletter-strip" class:compact>
	<div class="strip-copy">
		<span class="mono-label strip-kicker">{kicker}</span>
		<h2>{heading}</h2>
		<p>{copy}</p>
	</div>

	<div class="strip-form-wrap">
		{#if sent}
			<p class="strip-success">Thank you. You are subscribed to the newsletter.</p>
		{:else}
			<form class="strip-form" onsubmit={handleSubmit}>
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
				<button type="submit" class="strip-submit mono-label" disabled={sending}>
					{sending ? '...' : 'Join'}
				</button>
			</form>
			{#if error}
				<p class="strip-error">{error}</p>
			{/if}
		{/if}
	</div>
</div>

<style>
	.newsletter-strip {
		margin-top: var(--space-3xl);
		padding-top: var(--space-2xl);
		border-top: 1px solid var(--md-outline-variant);
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--space-xl) var(--space-3xl);
		flex-wrap: wrap;
	}

	.newsletter-strip.compact {
		max-width: var(--content-width);
	}

	.strip-copy {
		max-width: 48ch;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.strip-kicker {
		color: var(--md-outline);
		font-size: 0.68rem;
	}

	.strip-copy h2 {
		font-family: var(--font-display);
		font-size: var(--step-2);
		font-weight: 400;
		color: var(--md-on-surface);
		line-height: 1.2;
	}

	.strip-copy p {
		font-size: var(--step--1);
		color: var(--md-on-surface-variant);
		line-height: 1.6;
	}

	.strip-form-wrap {
		flex: 1 1 300px;
		max-width: 420px;
		min-width: 0;
	}

	.strip-form {
		position: relative;
		display: flex;
		align-items: stretch;
		gap: var(--space-sm);
		width: 100%;
	}

	.strip-form input[type='email'] {
		flex: 1;
		min-width: 0;
		padding: 0.68rem 0;
		border: none;
		border-bottom: 1px solid var(--md-on-surface);
		border-radius: 0;
		background: transparent;
		color: var(--md-on-surface);
		font-size: var(--step--1);
	}

	.strip-form input[type='email']:focus {
		outline: none;
	}

	.strip-form input[type='email']::placeholder {
		color: var(--md-outline);
	}

	.strip-submit {
		padding: 0.68rem 1.25rem;
		background: var(--md-on-surface);
		color: var(--md-surface);
		border: 1px solid var(--md-on-surface);
		border-radius: 0;
		flex-shrink: 0;
		transition: opacity var(--dur-fast) var(--ease-gallery);
	}

	.strip-submit:hover:not(:disabled) {
		opacity: 0.85;
	}

	.strip-submit:disabled {
		opacity: 0.55;
		cursor: not-allowed;
	}

	.strip-success {
		font-size: var(--step--1);
		color: var(--md-on-surface);
		line-height: 1.55;
	}

	.strip-error {
		margin-top: var(--space-xs);
		font-size: 0.8rem;
		color: var(--cat-paintings);
	}

	@media (max-width: 640px) {
		.newsletter-strip {
			flex-direction: column;
			align-items: stretch;
			gap: var(--space-lg);
			margin-top: var(--space-2xl);
		}

		.strip-form-wrap {
			flex: none;
			max-width: none;
			width: 100%;
		}
	}
</style>
