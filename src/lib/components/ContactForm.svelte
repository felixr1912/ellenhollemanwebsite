<script>
	import { PUBLIC_NEWSLETTER_URL } from '$env/static/public';

	/**
	 * @type {{ artworkTitle?: string }}
	 */
	let { artworkTitle = '' } = $props();

	let sending = $state(false);
	let sent = $state(false);
	let error = $state('');
	let subscribeNewsletter = $state(false);
	let subscribedNote = $state(false);

	async function handleSubmit(e) {
		e.preventDefault();
		sending = true;
		error = '';
		subscribedNote = false;

		try {
			const formData = new FormData(e.target);
			const response = await fetch('/forms/contact.html', {
				method: 'POST',
				headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
				body: new URLSearchParams(formData).toString()
			});
			if (!response.ok) throw new Error('Form submission failed');

			if (subscribeNewsletter && PUBLIC_NEWSLETTER_URL) {
				const email = String(formData.get('email') || '').trim();
				if (email) {
					const rawName = String(formData.get('from_name') || '').trim();
					const spaceIdx = rawName.indexOf(' ');
					const firstName = spaceIdx > 0 ? rawName.slice(0, spaceIdx) : rawName;
					const surname = spaceIdx > 0 ? rawName.slice(spaceIdx + 1).trim() : '';

					const nlData = new FormData();
					nlData.append('a', 'ga0yzre3ec');
					nlData.append('l', 'jgyzi3xu6m');
					if (firstName) nlData.append('NV65W9GTx7', firstName);
					if (surname) nlData.append('1rgfyQeYt2', surname);
					nlData.append('wg5PV9slKN', email);
					nlData.append('email', '');

					try {
						await fetch(PUBLIC_NEWSLETTER_URL, {
							method: 'POST',
							body: nlData,
							mode: 'no-cors'
						});
						subscribedNote = true;
					} catch (nlErr) {
						console.error('Newsletter opt-in error:', nlErr);
					}
				}
			}

			sent = true;
			subscribeNewsletter = false;
			e.target.reset();
		} catch (err) {
			error = 'Failed to send message. Please try again or email directly.';
			console.error('Form error:', err);
		} finally {
			sending = false;
		}
	}
</script>

<form onsubmit={handleSubmit} class="contact-form" name="contact" data-netlify="true" netlify-honeypot="bot-field">
	<input type="hidden" name="form-name" value="contact" />
	<p class="honeypot" aria-hidden="true">
		<label>Don't fill this out: <input name="bot-field" /></label>
	</p>
	{#if sent}
		<div class="success-message">
			<span class="mono-label success-kicker">Message Sent</span>
			<p>
				Thank you. Your message has been received and we will respond shortly.{subscribedNote ? ' You have also been subscribed to the newsletter.' : ''}
			</p>
			<button type="button" class="btn btn-outline" onclick={() => { sent = false; subscribedNote = false; }}>Send another</button>
		</div>
	{:else}
		<div class="form-group">
			<label for="from_name" class="mono-label">Name <span class="required">*</span></label>
			<input type="text" id="from_name" name="from_name" required placeholder="Your name" />
		</div>

		<div class="form-group">
			<label for="email" class="mono-label">Email <span class="required">*</span></label>
			<input type="email" id="email" name="email" required placeholder="your@email.com" />
		</div>

		<div class="form-group">
			<label for="phonenumber" class="mono-label">Phone</label>
			<input type="tel" id="phonenumber" name="phonenumber" placeholder="Your phone number" />
		</div>

		{#if artworkTitle}
			<input type="hidden" name="painting" value={artworkTitle} />
			<div class="form-group">
				<!-- svelte-ignore a11y_label_has_associated_control -->
				<label class="mono-label">Regarding</label>
				<p class="form-static">{artworkTitle}</p>
			</div>
		{/if}

		<div class="form-group">
			<label for="message" class="mono-label">Message <span class="required">*</span></label>
			<textarea id="message" name="message" required placeholder="Your message..." rows="5"></textarea>
		</div>

		<label class="newsletter-optin">
			<input type="checkbox" bind:checked={subscribeNewsletter} />
			<span>Also subscribe me to the studio newsletter</span>
		</label>

		{#if error}
			<p class="error-message">{error}</p>
		{/if}

		<button type="submit" class="btn btn-primary submit-btn" disabled={sending}>
			{sending ? 'Sending...' : 'Send Message'}
		</button>
	{/if}
</form>

<style>
	.contact-form {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
		max-width: 520px;
		width: 100%;
	}

	.honeypot {
		display: none;
	}

	.form-group {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		text-align: left;
	}

	label {
		color: var(--md-outline);
	}

	.required {
		color: var(--cat-paintings);
	}

	input:not([type='checkbox']),
	textarea {
		padding: 0.82rem 0.95rem;
		border: 1px solid var(--md-outline-variant);
		border-radius: 0;
		font-size: var(--step--1);
		background: var(--md-surface);
		color: var(--md-on-surface);
		transition: border-color var(--dur-fast) var(--ease-gallery);
	}

	input:not([type='checkbox']):focus,
	textarea:focus {
		outline: none;
		border-color: var(--md-on-surface);
	}

	input:not([type='checkbox'])::placeholder,
	textarea::placeholder {
		color: var(--md-outline);
		font-weight: 400;
	}

	.newsletter-optin {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		font-size: var(--step--1);
		color: var(--md-on-surface-variant);
		cursor: pointer;
	}

	.newsletter-optin input[type='checkbox'] {
		width: 16px;
		height: 16px;
		margin: 0;
		accent-color: var(--md-on-surface);
		border-radius: 0;
		cursor: pointer;
		flex-shrink: 0;
	}

	textarea {
		resize: vertical;
		min-height: 120px;
	}

	.form-static {
		font-family: var(--font-display);
		font-size: var(--step-0);
		color: var(--md-on-surface);
		padding: 0.75rem 0.95rem;
		border: 1px solid var(--md-outline-variant);
		background: var(--md-surface-container-low);
		border-radius: 0;
	}

	.submit-btn {
		width: 100%;
	}

	.submit-btn:disabled {
		opacity: 0.55;
		cursor: not-allowed;
	}

	.success-message {
		text-align: left;
		padding: var(--space-xl);
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-md);
		border: 1px solid var(--md-outline-variant);
		background: var(--md-surface-container-low);
		border-radius: 0;
	}

	.success-kicker {
		color: var(--md-outline);
	}

	.success-message p {
		color: var(--md-on-surface);
		font-size: var(--step-0);
	}

	.error-message {
		color: var(--cat-paintings);
		font-size: var(--step--1);
	}
</style>
