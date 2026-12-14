import { h as head, a as attr_class, b as attr_style, c as attr, e as ensure_array_like, d as escape_html, s as stringify } from "../../chunks/index.js";
import { p as page } from "../../chunks/index2.js";
import "@sveltejs/kit/internal";
import "../../chunks/exports.js";
import "../../chunks/utils.js";
import "@sveltejs/kit/internal/server";
import "../../chunks/root.js";
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children, data } = $$props;
    let navOpen = false;
    let scrolled = false;
    let scrollProgress = 0;
    let showProgress = false;
    let nlSending = false;
    const mobileNavItems = [
      {
        href: "/portfolio",
        label: "Portfolio",
        subtitle: "Paintings, mixed media, murals & portraits",
        match: (p) => p.startsWith("/portfolio")
      },
      {
        href: "/available",
        label: "Available",
        subtitle: "Original works ready for acquisition",
        match: (p) => p.startsWith("/available")
      },
      {
        href: "/archive",
        label: "Archive",
        subtitle: "Cultural & spatial works",
        match: (p) => p.startsWith("/archive")
      },
      {
        href: "/news",
        label: "News",
        subtitle: "Studio notes & updates",
        match: (p) => p.startsWith("/news")
      },
      {
        href: "/about",
        label: "My story",
        subtitle: "Biography & artist statement",
        match: (p) => p.startsWith("/about")
      },
      {
        href: "/calendar",
        label: "Calendar",
        subtitle: "Exhibitions & open studios",
        match: (p) => p.startsWith("/calendar")
      },
      {
        href: "/contact",
        label: "Contact",
        subtitle: "Inquiries & commissions",
        match: (p) => p.startsWith("/contact")
      }
    ];
    head("12qhfyh", $$renderer2, ($$renderer3) => {
      $$renderer3.push(`<link rel="preconnect" href="https://fonts.googleapis.com"/> <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous"/>`);
    });
    $$renderer2.push(`<div class="app svelte-12qhfyh"><header${attr_class("header svelte-12qhfyh", void 0, { "scrolled": scrolled })}><div class="header-inner container svelte-12qhfyh"><a href="/" class="logo svelte-12qhfyh"><span class="logo-name svelte-12qhfyh">Ellen Holleman</span> <span class="logo-subtitle mono-label svelte-12qhfyh">visual artist</span></a> <nav class="nav svelte-12qhfyh" aria-label="Main navigation"><ul class="nav-list svelte-12qhfyh"><li class="nav-item svelte-12qhfyh"><a href="/portfolio"${attr_class("svelte-12qhfyh", void 0, { "active": page.url.pathname.startsWith("/portfolio") })}>Portfolio</a></li> <li class="nav-item svelte-12qhfyh"><a href="/available"${attr_class("svelte-12qhfyh", void 0, { "active": page.url.pathname.startsWith("/available") })}>Available</a></li> <li class="nav-item svelte-12qhfyh"><a href="/archive"${attr_class("svelte-12qhfyh", void 0, { "active": page.url.pathname.startsWith("/archive") })}>Archive</a></li> <li class="nav-item svelte-12qhfyh"><a href="/news"${attr_class("svelte-12qhfyh", void 0, { "active": page.url.pathname.startsWith("/news") })}>News</a></li> <li class="nav-item svelte-12qhfyh"><a href="/about"${attr_class("svelte-12qhfyh", void 0, { "active": page.url.pathname.startsWith("/about") })}>My story</a></li> <li class="nav-item svelte-12qhfyh"><a href="/calendar"${attr_class("svelte-12qhfyh", void 0, { "active": page.url.pathname.startsWith("/calendar") })}>Calendar</a></li> <li class="nav-item svelte-12qhfyh"><a href="/contact"${attr_class("svelte-12qhfyh", void 0, { "active": page.url.pathname.startsWith("/contact") })}>Contact</a></li></ul> <button class="dark-mode-toggle svelte-12qhfyh" aria-label="Toggle dark mode">`);
    {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path></svg>`);
    }
    $$renderer2.push(`<!--]--></button></nav></div> <div${attr_class("header-progress-track svelte-12qhfyh", void 0, { "visible": showProgress })} aria-hidden="true"><span class="header-progress-fill svelte-12qhfyh"${attr_style(`transform: scaleX(${stringify(scrollProgress)});`)}></span></div></header> <button${attr_class("menu-toggle svelte-12qhfyh", void 0, { "active": navOpen })} aria-label="Toggle menu"${attr("aria-expanded", navOpen)}><span class="bar-stack svelte-12qhfyh" aria-hidden="true"><span class="bar bar-long svelte-12qhfyh"></span> <span class="bar bar-short svelte-12qhfyh"></span></span></button> <div${attr_class("mobile-overlay svelte-12qhfyh", void 0, { "open": navOpen })}${attr("aria-hidden", !navOpen)}><div class="mobile-overlay-top svelte-12qhfyh"><a href="/" class="logo svelte-12qhfyh"><span class="logo-name svelte-12qhfyh">Ellen Holleman</span> <span class="logo-subtitle mono-label svelte-12qhfyh">visual artist</span></a> <button class="mobile-close mono-label svelte-12qhfyh" aria-label="Close menu">Close ✕</button></div> <nav class="mobile-nav svelte-12qhfyh" aria-label="Mobile navigation"><ul class="mobile-nav-list svelte-12qhfyh"><!--[-->`);
    const each_array = ensure_array_like(mobileNavItems);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let item = each_array[$$index];
      const isActive = item.match(page.url.pathname);
      $$renderer2.push(`<li class="mobile-nav-item svelte-12qhfyh"><a${attr("href", item.href)}${attr_class("svelte-12qhfyh", void 0, { "active": isActive })}><span class="mobile-label-group svelte-12qhfyh"><span class="mobile-label svelte-12qhfyh">${escape_html(item.label)}</span> <span class="mobile-sub svelte-12qhfyh">${escape_html(item.subtitle)}</span></span> <span class="mobile-arrow mono-label svelte-12qhfyh" aria-hidden="true">→</span></a></li>`);
    }
    $$renderer2.push(`<!--]--></ul></nav> <div class="mobile-overlay-footer svelte-12qhfyh"><button class="dark-mode-toggle-overlay mono-label svelte-12qhfyh" aria-label="Toggle dark mode">${escape_html("Dark Mode")}</button> `);
    if (data.siteSettings?.social_facebook || data.siteSettings?.social_instagram || data.siteSettings?.social_linkedin) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="mobile-socials svelte-12qhfyh">`);
      if (data.siteSettings?.social_facebook) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<a${attr("href", data.siteSettings.social_facebook)} target="_blank" rel="noopener" aria-label="Facebook">Facebook</a>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.siteSettings?.social_instagram) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<a${attr("href", data.siteSettings.social_instagram)} target="_blank" rel="noopener" aria-label="Instagram">Instagram</a>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.siteSettings?.social_linkedin) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<a${attr("href", data.siteSettings.social_linkedin)} target="_blank" rel="noopener" aria-label="LinkedIn">LinkedIn</a>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></div> <main class="page-content" style="padding-top: 74px;">`);
    children($$renderer2);
    $$renderer2.push(`<!----></main> <footer class="footer svelte-12qhfyh"><div class="footer-inner container"><div class="footer-brand svelte-12qhfyh"><a href="/" class="footer-wordmark svelte-12qhfyh"><span class="footer-wordmark-name svelte-12qhfyh">Ellen Holleman</span></a></div> <div class="footer-grid svelte-12qhfyh"><div class="footer-col svelte-12qhfyh"><h4 class="mono-label svelte-12qhfyh">Explore</h4> <ul class="svelte-12qhfyh"><li class="svelte-12qhfyh"><a href="/portfolio" class="svelte-12qhfyh">Portfolio</a></li> <li class="svelte-12qhfyh"><a href="/available" class="svelte-12qhfyh">Available Works</a></li> <li class="svelte-12qhfyh"><a href="/archive" class="svelte-12qhfyh">Archive</a></li> <li class="svelte-12qhfyh"><a href="/about" class="svelte-12qhfyh">About</a></li> <li class="svelte-12qhfyh"><a href="/calendar" class="svelte-12qhfyh">Calendar</a></li></ul></div> <div class="footer-col svelte-12qhfyh"><h4 class="mono-label svelte-12qhfyh">Information</h4> <ul class="svelte-12qhfyh"><li class="svelte-12qhfyh"><a href="/terms-and-conditions" class="svelte-12qhfyh">Terms &amp; Conditions</a></li> <li class="svelte-12qhfyh"><a href="/privacy-policy" class="svelte-12qhfyh">Privacy Policy</a></li> <li class="svelte-12qhfyh"><a href="/copyright" class="svelte-12qhfyh">Copyright</a></li> <li class="svelte-12qhfyh"><a${attr("href", `mailto:${stringify(data.siteSettings?.email || "info@ellenholleman.nl")}`)} class="svelte-12qhfyh">${escape_html(data.siteSettings?.email || "info@ellenholleman.nl")}</a></li></ul> `);
    if (data.siteSettings?.social_facebook || data.siteSettings?.social_instagram || data.siteSettings?.social_linkedin) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="social-links svelte-12qhfyh">`);
      if (data.siteSettings?.social_instagram) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<a${attr("href", data.siteSettings.social_instagram)} target="_blank" rel="noopener" class="svelte-12qhfyh">Instagram</a>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.siteSettings?.social_facebook) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<a${attr("href", data.siteSettings.social_facebook)} target="_blank" rel="noopener" class="svelte-12qhfyh">Facebook</a>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.siteSettings?.social_linkedin) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<a${attr("href", data.siteSettings.social_linkedin)} target="_blank" rel="noopener" class="svelte-12qhfyh">LinkedIn</a>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <div class="footer-col footer-newsletter svelte-12qhfyh"><h4 class="mono-label svelte-12qhfyh">Newsletter</h4> `);
    {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<p class="nl-copy svelte-12qhfyh">Join my mailing list for early access to new paintings, exhibition news, and behind-the-scenes updates.</p> <form class="nl-form svelte-12qhfyh"><input type="hidden" name="a" value="ga0yzre3ec"/> <input type="hidden" name="l" value="jgyzi3xu6m"/> <input type="email" name="wg5PV9slKN" placeholder="Email address" aria-label="Email address for newsletter" required="" class="svelte-12qhfyh"/> <input autocomplete="new-password" type="email" name="email" style="position:absolute;top:-9999px;left:-9999px;" tabindex="-1" class="svelte-12qhfyh"/> <button type="submit" class="nl-submit mono-label svelte-12qhfyh"${attr("disabled", nlSending, true)}>${escape_html("Join")}</button></form> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="footer-bottom svelte-12qhfyh"><p>© ${escape_html((/* @__PURE__ */ new Date()).getFullYear())} Ellen Holleman Visual Artist. All rights reserved.</p> <a href="https://ferismarketing.com/" target="_blank" rel="noopener">Made by Feris</a></div></div></footer></div>`);
  });
}
export {
  _layout as default
};
