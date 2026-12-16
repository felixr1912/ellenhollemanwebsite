import { a as attr_class, c as attr, d as escape_html, s as stringify, b as attr_style, a6 as bind_props, h as head, e as ensure_array_like, f as derived } from "../../../../../chunks/index.js";
import { C as ContactForm, N as NewsletterModal } from "../../../../../chunks/NewsletterModal.js";
import { S as SEO, h as html } from "../../../../../chunks/SEO.js";
import { b as assetUrl } from "../../../../../chunks/directus.js";
function Lightbox($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      open = false,
      images = [],
      initialIndex = 0,
      title = "",
      onInquire = null
    } = $$props;
    let currentIndex = 0;
    let scale = 1;
    let panX = 0;
    let panY = 0;
    let dragging = false;
    let chromeFaded = false;
    if (open && images.length > 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div${attr_class("lightbox-backdrop svelte-lnsl0r", void 0, { "chrome-faded": chromeFaded })} role="dialog" aria-modal="true"${attr("aria-label", title ? `${title} studio lightbox` : "Artwork studio lightbox")} tabindex="-1"><button class="lightbox-close mono-label svelte-lnsl0r" aria-label="Close lightbox">Close ✕</button> `);
      if (title) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="lightbox-header svelte-lnsl0r"><span class="lightbox-title svelte-lnsl0r">${escape_html(title)}</span></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->  <div${attr_class("lightbox-stage svelte-lnsl0r", void 0, { "zoomed": scale > 1, "dragging": dragging })}><img${attr("src", images[currentIndex])}${attr("alt", `${stringify(title || "Artwork")} - Full view ${stringify(currentIndex + 1)}`)} draggable="false"${attr_style(`transform: translate(${stringify(panX)}px, ${stringify(panY)}px) scale(${stringify(scale)});`)} class="svelte-lnsl0r"/></div> <div class="lightbox-toolbar svelte-lnsl0r" role="toolbar" aria-label="Lightbox controls" tabindex="-1">`);
      if (images.length > 1) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<button class="tb-icon svelte-lnsl0r" aria-label="Previous image"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><polyline points="15 18 9 12 15 6"></polyline></svg></button> <span class="tb-count svelte-lnsl0r">${escape_html(currentIndex + 1)} / ${escape_html(images.length)}</span> <button class="tb-icon svelte-lnsl0r" aria-label="Next image"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><polyline points="9 18 15 12 9 6"></polyline></svg></button> <span class="tb-divider svelte-lnsl0r" aria-hidden="true"></span>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <button class="tb-icon svelte-lnsl0r"${attr("disabled", scale <= 1, true)} aria-label="Zoom out"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><line x1="6" y1="12" x2="18" y2="12"></line></svg></button> <button class="tb-zoom-readout svelte-lnsl0r" aria-label="Reset zoom to 100%">${escape_html(Math.round(scale * 100))}%</button> <button class="tb-icon svelte-lnsl0r"${attr("disabled", scale >= 2.5, true)} aria-label="Zoom in"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><line x1="12" y1="6" x2="12" y2="18"></line><line x1="6" y1="12" x2="18" y2="12"></line></svg></button> `);
      if (onInquire) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="tb-divider svelte-lnsl0r" aria-hidden="true"></span> <button class="tb-inquire mono-label svelte-lnsl0r">Inquire</button>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { open });
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let showLightbox = false;
    let showNewsletter = false;
    let lightboxIndex = 0;
    let images = derived(() => (data.artwork.images || []).map((img) => assetUrl(img.directus_files_id, { width: "1200", quality: "90", format: "webp" })).filter(Boolean));
    const markerVars = {
      "paintings": "var(--cat-paintings)",
      "mixed-media": "var(--cat-mixed-media)",
      "portraits": "var(--cat-portraits)",
      "murals": "var(--cat-murals)"
    };
    let categoryLabel = derived(() => data.artwork.category ? data.artwork.category.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) : "");
    let markerColor = derived(() => markerVars[data.artwork.category] || "var(--md-outline)");
    let isMural = derived(() => data.artwork.category === "murals");
    let isAvailable = derived(() => data.artwork.availability === "available");
    let isSold = derived(() => data.artwork.availability === "sold");
    let isPrivateCollection = derived(() => data.artwork.availability === "private_collection");
    let safeSlug = derived(() => (data.artwork.slug || String(data.artwork.id || "item")).replace(/[^a-zA-Z0-9_-]/g, "-"));
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("ror2uw", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>${escape_html(data.artwork.title)} — ${escape_html(data.categoryTitle)} — ${escape_html(data.siteName)}</title>`);
        });
      });
      SEO($$renderer3, {
        title: `${stringify(data.artwork.title)} — ${stringify(data.categoryTitle)} — ${stringify(data.siteName)}`,
        description: `${stringify(data.artwork.title)}${stringify(data.artwork.materials ? ` — ${data.artwork.materials}` : "")}${stringify(data.artwork.dimensions ? `, ${data.artwork.dimensions}` : "")} by Ellen Holleman.`,
        image: data.artwork.images?.[0]?.directus_files_id ? assetUrl(data.artwork.images[0].directus_files_id, {
          width: "1200",
          height: "630",
          fit: "cover",
          quality: "85",
          format: "webp"
        }) : "",
        type: "article",
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "VisualArtwork",
          name: data.artwork.title,
          artist: { "@type": "Person", name: "Ellen Holleman" },
          artMedium: data.artwork.materials || void 0,
          artform: data.categoryTitle,
          dateCreated: data.artwork.year || void 0,
          image: data.artwork.images?.[0]?.directus_files_id ? assetUrl(data.artwork.images[0].directus_files_id, { width: "1200", quality: "85" }) : void 0,
          offers: data.artwork.availability === "available" ? {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            priceCurrency: "EUR"
          } : void 0
        }
      });
      $$renderer3.push(`<!----> <div class="container detail-page svelte-ror2uw"><div class="detail-top-bar svelte-ror2uw"><a href="/portfolio" class="m3-back-btn">← Back to Portfolio</a></div> <section class="artwork-detail svelte-ror2uw"><div class="artwork-gallery svelte-ror2uw">`);
      if (images().length > 0) {
        $$renderer3.push("<!--[0-->");
        $$renderer3.push(`<div class="canvas-stage svelte-ror2uw"><button type="button" class="primary-canvas-btn svelte-ror2uw"${attr_style(`view-transition-name: artwork-${stringify(safeSlug())};`)}${attr("aria-label", `Inspect ${stringify(data.artwork.title)} full-screen`)}><img${attr("src", images()[0])}${attr("alt", data.artwork.title)} loading="eager" draggable="false" class="svelte-ror2uw"/></button></div> <div class="stage-bar svelte-ror2uw"><button type="button" class="inspect-link mono-label svelte-ror2uw">Inspect Full-Screen ↗</button></div>`);
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]--></div> <div class="artwork-card svelte-ror2uw">`);
      if (categoryLabel()) {
        $$renderer3.push("<!--[0-->");
        $$renderer3.push(`<div class="category-row mono-label svelte-ror2uw"><span class="cat-marker"${attr_style(`background-color: ${stringify(markerColor())};`)} aria-hidden="true"></span> <span>${escape_html(categoryLabel())}</span></div>`);
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]--> <h1 class="artwork-title svelte-ror2uw">${escape_html(data.artwork.title)}</h1> `);
      if (data.artwork.description) {
        $$renderer3.push("<!--[0-->");
        $$renderer3.push(`<div class="about-text svelte-ror2uw">${html(data.artwork.description)}</div>`);
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]--> `);
      if (!isMural()) {
        $$renderer3.push("<!--[0-->");
        $$renderer3.push(`<dl class="artwork-meta svelte-ror2uw">`);
        if (data.artwork.year) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="meta-row svelte-ror2uw"><dt class="meta-label mono-label svelte-ror2uw">Year</dt> <dd class="meta-value mono-value svelte-ror2uw">${escape_html(data.artwork.year)}</dd></div>`);
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (data.artwork.materials) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="meta-row svelte-ror2uw"><dt class="meta-label mono-label svelte-ror2uw">Medium</dt> <dd class="meta-value svelte-ror2uw">${escape_html(data.artwork.materials)}</dd></div>`);
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (data.artwork.dimensions) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="meta-row svelte-ror2uw"><dt class="meta-label mono-label svelte-ror2uw">Dimensions</dt> <dd class="meta-value mono-value svelte-ror2uw">${escape_html(data.artwork.dimensions)}</dd></div>`);
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (data.artwork.collection_name) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="meta-row svelte-ror2uw"><dt class="meta-label mono-label svelte-ror2uw">Provenance</dt> <dd class="meta-value svelte-ror2uw">${escape_html(data.artwork.collection_name)}</dd></div>`);
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (data.artwork.price) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<div class="meta-row svelte-ror2uw"><dt class="meta-label mono-label svelte-ror2uw">Price</dt> <dd class="meta-value price-value svelte-ror2uw">€${escape_html(data.artwork.price.toLocaleString())}</dd></div>`);
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--></dl>`);
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]--> `);
      if (!isMural()) {
        $$renderer3.push("<!--[0-->");
        $$renderer3.push(`<button class="inquire-btn mono-label svelte-ror2uw">Inquire About This Work</button>`);
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]--> `);
      if (isAvailable()) {
        $$renderer3.push("<!--[0-->");
        $$renderer3.push(`<div class="availability mono-label svelte-ror2uw"><span class="availability-square available svelte-ror2uw"></span> Available for purchase</div>`);
      } else if (isSold()) {
        $$renderer3.push("<!--[1-->");
        $$renderer3.push(`<div class="availability mono-label svelte-ror2uw"><span class="availability-square svelte-ror2uw"></span> Sold</div>`);
      } else if (isPrivateCollection()) {
        $$renderer3.push("<!--[2-->");
        $$renderer3.push(`<div class="availability mono-label svelte-ror2uw"><span class="availability-square svelte-ror2uw"></span> Private Collection</div>`);
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]--> `);
      if (isSold() || isPrivateCollection()) {
        $$renderer3.push("<!--[0-->");
        $$renderer3.push(`<div class="sold-newsletter svelte-ror2uw"><button type="button" class="sold-newsletter-link mono-label svelte-ror2uw">Get notified of new works →</button></div>`);
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]--></div></section> `);
      if (images().length > 1) {
        $$renderer3.push("<!--[0-->");
        $$renderer3.push(`<section class="visual-essay svelte-ror2uw"><span class="mono-label essay-heading svelte-ror2uw">Surface Studies &amp; Details</span> <div class="essay-sequence svelte-ror2uw"><!--[-->`);
        const each_array = ensure_array_like(images().slice(1));
        for (let i = 0, $$length = each_array.length; i < $$length; i++) {
          let src = each_array[i];
          $$renderer3.push(`<button type="button" class="essay-frame svelte-ror2uw"${attr("aria-label", `Inspect ${stringify(data.artwork.title)} detail ${stringify(i + 2)}`)}><img${attr("src", src)}${attr("alt", `${stringify(data.artwork.title)} — detail ${stringify(i + 2)}`)} loading="lazy" draggable="false" class="svelte-ror2uw"/></button>`);
        }
        $$renderer3.push(`<!--]--></div></section>`);
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]--></div> `);
      Lightbox($$renderer3, {
        images: images(),
        initialIndex: lightboxIndex,
        title: data.artwork.title,
        onInquire: !isMural() ? () => {
          showLightbox = false;
        } : null,
        get open() {
          return showLightbox;
        },
        set open($$value) {
          showLightbox = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----> <dialog class="inquiry-dialog svelte-ror2uw"><button class="close-btn mono-label svelte-ror2uw" aria-label="Close">✕</button> <div class="modal-content svelte-ror2uw"><span class="mono-label modal-kicker svelte-ror2uw">Artwork Inquiry</span> <h2 class="svelte-ror2uw">${escape_html(data.artwork.title)}</h2> `);
      ContactForm($$renderer3, { artworkTitle: data.artwork.title });
      $$renderer3.push(`<!----></div></dialog> `);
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
