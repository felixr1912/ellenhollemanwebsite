import { c as attr, d as escape_html, a6 as bind_props } from "./index.js";
function ContactForm($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { artworkTitle = "" } = $$props;
    let sending = false;
    let subscribeNewsletter = false;
    $$renderer2.push(`<form class="contact-form svelte-fq8g2m" name="contact" data-netlify="true" netlify-honeypot="bot-field"><input type="hidden" name="form-name" value="contact" class="svelte-fq8g2m"/> <p class="honeypot svelte-fq8g2m" aria-hidden="true"><label class="svelte-fq8g2m">Don't fill this out: <input name="bot-field" class="svelte-fq8g2m"/></label></p> `);
    {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<div class="form-group svelte-fq8g2m"><label for="from_name" class="mono-label svelte-fq8g2m">Name <span class="required svelte-fq8g2m">*</span></label> <input type="text" id="from_name" name="from_name" required="" placeholder="Your name" class="svelte-fq8g2m"/></div> <div class="form-group svelte-fq8g2m"><label for="email" class="mono-label svelte-fq8g2m">Email <span class="required svelte-fq8g2m">*</span></label> <input type="email" id="email" name="email" required="" placeholder="your@email.com" class="svelte-fq8g2m"/></div> <div class="form-group svelte-fq8g2m"><label for="phonenumber" class="mono-label svelte-fq8g2m">Phone</label> <input type="tel" id="phonenumber" name="phonenumber" placeholder="Your phone number" class="svelte-fq8g2m"/></div> `);
      if (artworkTitle) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<input type="hidden" name="painting"${attr("value", artworkTitle)} class="svelte-fq8g2m"/> <div class="form-group svelte-fq8g2m"><label class="mono-label svelte-fq8g2m">Regarding</label> <p class="form-static svelte-fq8g2m">${escape_html(artworkTitle)}</p></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="form-group svelte-fq8g2m"><label for="message" class="mono-label svelte-fq8g2m">Message <span class="required svelte-fq8g2m">*</span></label> <textarea id="message" name="message" required="" placeholder="Your message..." rows="5" class="svelte-fq8g2m"></textarea></div> <label class="newsletter-optin svelte-fq8g2m"><input type="checkbox"${attr("checked", subscribeNewsletter, true)} class="svelte-fq8g2m"/> <span>Also subscribe me to the studio newsletter</span></label> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <button type="submit" class="btn btn-primary submit-btn svelte-fq8g2m"${attr("disabled", sending, true)}>${escape_html("Send Message")}</button>`);
    }
    $$renderer2.push(`<!--]--></form>`);
  });
}
function NewsletterModal($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { open = false, onclose = () => {
    } } = $$props;
    let sending = false;
    $$renderer2.push(`<dialog class="newsletter-modal svelte-m2qpe8"><button class="close-btn mono-label svelte-m2qpe8" aria-label="Close">✕</button> <div class="modal-content svelte-m2qpe8">`);
    {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<span class="mono-label status-kicker svelte-m2qpe8">Studio Notes</span> <h2 class="svelte-m2qpe8">Newsletter</h2> <p class="svelte-m2qpe8">Join my mailing list for early access to new paintings, exhibition news, and behind-the-scenes updates.</p> <form class="svelte-m2qpe8"><input type="hidden" name="a" value="ga0yzre3ec" class="svelte-m2qpe8"/> <input type="hidden" name="l" value="jgyzi3xu6m" class="svelte-m2qpe8"/> <div class="form-row svelte-m2qpe8"><input type="text" name="NV65W9GTx7" placeholder="First name" class="svelte-m2qpe8"/> <input type="text" name="1rgfyQeYt2" placeholder="Surname" class="svelte-m2qpe8"/></div> <input type="email" name="wg5PV9slKN" placeholder="Email address" required="" class="svelte-m2qpe8"/> <input autocomplete="new-password" type="email" name="email" style="position:absolute;top:-9999px;left:-9999px;" tabindex="-1" class="svelte-m2qpe8"/> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <button type="submit" class="subscribe-btn mono-label svelte-m2qpe8"${attr("disabled", sending, true)}>${escape_html("Subscribe")}</button></form> <p class="disclaimer svelte-m2qpe8">Unsubscribe anytime.</p>`);
    }
    $$renderer2.push(`<!--]--></div></dialog>`);
    bind_props($$props, { open });
  });
}
export {
  ContactForm as C,
  NewsletterModal as N
};
