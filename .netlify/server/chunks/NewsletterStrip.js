import { a as attr_class, d as escape_html, c as attr } from "./index.js";
function NewsletterStrip($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      kicker = "Newsletter",
      heading = "Receive occasional studio letters",
      copy = "Invitations to exhibitions and early previews of new works.",
      compact = false
    } = $$props;
    let sending = false;
    $$renderer2.push(`<div${attr_class("newsletter-strip svelte-16oc2c3", void 0, { "compact": compact })}><div class="strip-copy svelte-16oc2c3"><span class="mono-label strip-kicker svelte-16oc2c3">${escape_html(kicker)}</span> <h2 class="svelte-16oc2c3">${escape_html(heading)}</h2> <p class="svelte-16oc2c3">${escape_html(copy)}</p></div> <div class="strip-form-wrap svelte-16oc2c3">`);
    {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<form class="strip-form svelte-16oc2c3"><input type="hidden" name="a" value="ga0yzre3ec"/> <input type="hidden" name="l" value="jgyzi3xu6m"/> <input type="email" name="wg5PV9slKN" placeholder="Email address" aria-label="Email address for newsletter" required="" class="svelte-16oc2c3"/> <input autocomplete="new-password" type="email" name="email" style="position:absolute;top:-9999px;left:-9999px;" tabindex="-1" class="svelte-16oc2c3"/> <button type="submit" class="strip-submit mono-label svelte-16oc2c3"${attr("disabled", sending, true)}>${escape_html("Join")}</button></form> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div></div>`);
  });
}
export {
  NewsletterStrip as N
};
