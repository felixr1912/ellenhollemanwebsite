import { c as attr, d as escape_html, g as bind_props, h as head, s as stringify } from "../../../chunks/index.js";
import { C as ContactForm } from "../../../chunks/ContactForm.js";
import { S as SEO } from "../../../chunks/SEO.js";
function NewsletterModal($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { open = false, onclose = () => {
    } } = $$props;
    let sending = false;
    $$renderer2.push(`<dialog class="newsletter-modal svelte-m2qpe8"><button class="close-btn mono-label svelte-m2qpe8" aria-label="Close">✕</button> <div class="modal-content svelte-m2qpe8">`);
    {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<span class="mono-label status-kicker svelte-m2qpe8">Studio Notes</span> <h2 class="svelte-m2qpe8">Newsletter</h2> <p class="svelte-m2qpe8">Subscribe to receive occasional notes about new artworks and upcoming exhibitions.</p> <form class="svelte-m2qpe8"><input type="hidden" name="a" value="ga0yzre3ec" class="svelte-m2qpe8"/> <input type="hidden" name="l" value="jgyzi3xu6m" class="svelte-m2qpe8"/> <div class="form-row svelte-m2qpe8"><input type="text" name="NV65W9GTx7" placeholder="First name" class="svelte-m2qpe8"/> <input type="text" name="1rgfyQeYt2" placeholder="Surname" class="svelte-m2qpe8"/></div> <input type="email" name="wg5PV9slKN" placeholder="Email address" required="" class="svelte-m2qpe8"/> <input autocomplete="new-password" type="email" name="email" style="position:absolute;top:-9999px;left:-9999px;" tabindex="-1" class="svelte-m2qpe8"/> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <button type="submit" class="subscribe-btn mono-label svelte-m2qpe8"${attr("disabled", sending, true)}>${escape_html("Subscribe")}</button></form> <p class="disclaimer svelte-m2qpe8">Unsubscribe anytime.</p>`);
    }
    $$renderer2.push(`<!--]--></div></dialog>`);
    bind_props($$props, { open });
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let showNewsletter = false;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("1bv7ezn", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>${escape_html(data.pageTitles.contact)} — ${escape_html(data.siteName)}</title>`);
        });
      });
      SEO($$renderer3, {
        title: `${stringify(data.pageTitles.contact)} — ${stringify(data.siteName)}`,
        description: "Get in touch with Ellen Holleman for artwork inquiries, collaborations, or commissions."
      });
      $$renderer3.push(`<!----> <div class="container"><section class="contact-section svelte-1bv7ezn"><div class="contact-header svelte-1bv7ezn"><h1 class="page-title svelte-1bv7ezn">${escape_html(data.pageTitles.contact)}</h1> <p class="svelte-1bv7ezn">Have a question about an artwork, want to arrange a studio visit, or discuss a commission? Send a message below.</p></div> <div class="contact-body svelte-1bv7ezn">`);
      ContactForm($$renderer3, {});
      $$renderer3.push(`<!----> <div class="contact-aside svelte-1bv7ezn"><div class="info-block svelte-1bv7ezn"><h3 class="mono-label svelte-1bv7ezn">Direct Contact</h3> <a${attr("href", `mailto:${stringify(data.siteSettings?.email || "info@ellenholleman.nl")}`)} class="info-link svelte-1bv7ezn">${escape_html(data.siteSettings?.email || "info@ellenholleman.nl")}</a></div> `);
      if (data.siteSettings?.social_instagram || data.siteSettings?.social_facebook || data.siteSettings?.social_linkedin) {
        $$renderer3.push("<!--[0-->");
        $$renderer3.push(`<div class="info-block svelte-1bv7ezn"><h3 class="mono-label svelte-1bv7ezn">Follow</h3> <div class="social-row svelte-1bv7ezn">`);
        if (data.siteSettings?.social_instagram) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<a${attr("href", data.siteSettings.social_instagram)} target="_blank" rel="noopener" class="svelte-1bv7ezn">Instagram</a>`);
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (data.siteSettings?.social_facebook) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<a${attr("href", data.siteSettings.social_facebook)} target="_blank" rel="noopener" class="svelte-1bv7ezn">Facebook</a>`);
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (data.siteSettings?.social_linkedin) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<a${attr("href", data.siteSettings.social_linkedin)} target="_blank" rel="noopener" class="svelte-1bv7ezn">LinkedIn</a>`);
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--></div></div>`);
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]--> <button class="btn btn-outline newsletter-btn svelte-1bv7ezn">Join Newsletter</button></div></div></section></div> `);
      NewsletterModal($$renderer3, {
        get open() {
          return showNewsletter;
        },
        set open($$value) {
          showNewsletter = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
export {
  _page as default
};
