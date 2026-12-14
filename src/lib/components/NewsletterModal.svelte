<script>
	import { PUBLIC_NEWSLETTER_URL } from '$env/static/public';

	/**
	 * @type {{ open?: boolean, onclose?: () => void }}
	 */
	let { open = $bindable(false), onclose = () => {} } = $props();

	let dialogEl = $state(null);
	let sending = $state(false);
	let sent = $state(false);
	let error = $state('');

	$effect(() => {
		if (!dialogEl) return;
		if (open) {
			dialogEl.showModal();
		} else {
			dialogEl.close();
		}
	});

	function handleClose() {
		open = false;
		onclose();
		setTimeout(() => {
			sent = false;
			error = '';
		}, 250);
	}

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
			error = 'Something went wrong. Please try again.';
			console.error('Newsletter error:', err);
		} finally {
			sending = false;
		}
	}
</script>

<dialog bind:this={dialogEl} class="newsletter-modal" onclose={handleClose}>
	<button class="close-btn mono-label" onclick={handleClose} aria-label="Close">
		✕
	</button>

	<div class="modal-content">
		{#if sent}
			<div class="success-state">
				<span class="mono-label status-kicker">Confirmed</span>
				<h2>You're subscribed</h2>
				<p>Thank you for signing up. You will receive early access to new paintings, exhibition news, and behind-the-scenes updates.</p>
				<button class="subscribe-btn mono-label" onclick={handleClose}>Close</button>
			</div>
		{:else}
			<span class="mono-label status-kicker">Studio Notes</span>
			<h2>Newsletter</h2>
			<p>Join my mailing list for early access to new paintings, exhibition news, and behind-the-scenes updates.</p>

			<form onsubmit={handleSubmit}>
				<input type="hidden" name="a" value="ga0yzre3ec" />
				<input type="hidden" name="l" value="jgyzi3xu6m" />

				<div class="form-row">
					<input type="text" name="NV65W9GTx7" placeholder="First name" />
					<input type="text" name="1rgfyQeYt2" placeholder="Surname" />
				</div>
				<input type="email" name="wg5PV9slKN" placeholder="Email address" required />

				<!-- Honeypot -->
				<input autocomplete="new-password" type="email" name="email" style="position:absolute;top:-9999px;left:-9999px;" tabindex="-1" />

				{#if error}
					<p class="error-message">{error}</p>
				{/if}

				<button type="submit" class="subscribe-btn mono-label" disabled={sending}>
					{sending ? 'Subscribing...' : 'Subscribe'}
				</button>
			</form>

			<p class="disclaimer">Unsubscribe anytime.</p>
		{/if}
	</div>
</dialog>

<style>
	.newsletter-modal {
		max-width: 440px;
		width: 90vw;
		padding: var(--space-2xl) var(--space-xl);
		border-radius: 0;
		border: 1px solid var(--md-outline-variant);
		background: var(--md-surface);
	}

	.close-btn {
		position: absolute;
		top: var(--space-md);
		right: var(--space-md);
		width: 32px;
		height: 32px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 0;
		background: transparent;
		border: 1px solid var(--md-outline-variant);
		color: var(--md-on-surface-variant);
		transition:
			border-color var(--dur-fast) var(--ease-gallery),
			color var(--dur-fast) var(--ease-gallery);
		cursor: pointer;
	}

	.close-btn:hover {
		color: var(--md-on-surface);
		border-color: var(--md-on-surface);
	}

	.modal-content {
		text-align: left;
		display: flex;
		flex-direction: column;
		align-items: stretch;
	}

	.status-kicker {
		color: var(--md-outline);
		margin-bottom: var(--space-xs);
	}

	.modal-content h2 {
		font-family: var(--font-display);
		font-size: var(--step-3);
		font-weight: 400;
		margin-bottom: var(--space-sm);
	}

	.modal-content > p {
		font-size: var(--step--1);
		color: var(--md-on-surface-variant);
		margin-bottom: var(--space-xl);
		line-height: 1.6;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		width: 100%;
	}

	.form-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-md);
	}

	@media (max-width: 480px) {
		.form-row {
			grid-template-columns: 1fr;
		}
	}

	input[type='text'],
	input[type='email'] {
		padding: 0.78rem 0.9rem;
		border: 1px solid var(--md-outline-variant);
		border-radius: 0;
		font-size: var(--step--1);
		background-color: var(--md-surface);
		color: var(--md-on-surface);
		transition: border-color var(--dur-fast) var(--ease-gallery);
		width: 100%;
	}

	input[type='text']::placeholder,
	input[type='email']::placeholder {
		color: var(--md-outline);
	}

	input:focus {
		outline: none;
		border-color: var(--md-on-surface);
	}

	.subscribe-btn {
		width: 100%;
		padding: 0.9rem;
		color: var(--md-on-primary);
		background-color: var(--md-primary);
		border: 1px solid var(--md-primary);
		border-radius: 0;
		cursor: pointer;
		transition: opacity var(--dur-fast) var(--ease-gallery);
	}

	.subscribe-btn:hover:not(:disabled) {
		opacity: 0.86;
	}

	.subscribe-btn:disabled {
		opacity: 0.55;
		cursor: not-allowed;
	}

	.success-state {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		padding: var(--space-md) 0;
	}

	.success-state h2 {
		font-family: var(--font-display);
		font-size: var(--step-3);
		font-weight: 400;
	}

	.success-state p {
		font-size: var(--step--1);
		color: var(--md-on-surface-variant);
		line-height: 1.6;
		margin-bottom: var(--space-lg);
	}

	.error-message {
		color: var(--cat-paintings);
		font-size: var(--step--1);
	}

	.disclaimer {
		font-size: 0.75rem;
		color: var(--md-outline);
		margin-top: var(--space-md);
		margin-bottom: 0;
	}
</style>
