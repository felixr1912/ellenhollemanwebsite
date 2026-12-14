import { h as head, s as stringify, d as escape_html, e as ensure_array_like, a as attr_class, b as attr_style, c as attr, f as derived } from "../../../chunks/index.js";
import { A as ArtworkCard } from "../../../chunks/ArtworkCard.js";
import "../../../chunks/directus.js";
import "../../../chunks/ArtworkIndexList.svelte_svelte_type_style_lang.js";
import { N as NewsletterStrip } from "../../../chunks/NewsletterStrip.js";
import { S as SEO } from "../../../chunks/SEO.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let activeCategory = "all";
    let viewMode = "gallery";
    const categories = [
      { slug: "all", title: "All Available", marker: null },
      {
        slug: "paintings",
        title: "Paintings",
        marker: "var(--cat-paintings)"
      },
      {
        slug: "mixed-media",
        title: "Mixed Media",
        marker: "var(--cat-mixed-media)"
      },
      {
        slug: "portraits",
        title: "Portraits",
        marker: "var(--cat-portraits)"
      }
    ];
    function getCategoryCount(slug) {
      if (slug === "all") return data.artworks.length;
      return data.artworks.filter((a) => a.category === slug).length;
    }
    let filteredArtworks = derived(
      () => data.artworks
    );
    let columnCount = derived(() => {
      return 3;
    });
    let columns = derived(() => {
      const cols = Array.from({ length: columnCount() }, () => []);
      filteredArtworks().forEach((item, i) => cols[i % columnCount()].push(item));
      return cols;
    });
    head("1yb49kk", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(data.pageTitles.available)} — ${escape_html(data.siteName)}</title>`);
      });
    });
    SEO($$renderer2, {
      title: `${stringify(data.pageTitles.available)} — ${stringify(data.siteName)}`,
      description: "Browse available artworks by Ellen Holleman — paintings, mixed media, and more, ready for purchase."
    });
    $$renderer2.push(`<!----> <div class="container"><section class="available-section svelte-1yb49kk"><div class="available-header svelte-1yb49kk"><div><h1 class="page-title svelte-1yb49kk">${escape_html(data.pageTitles.available)}</h1> <p class="page-subtitle svelte-1yb49kk">Original works ready for acquisition directly from the studio</p></div> <span class="mono-label available-count svelte-1yb49kk">${escape_html(filteredArtworks().length)} ${escape_html(filteredArtworks().length === 1 ? "Work" : "Works")} Available</span></div> `);
    if (data.artworks.length > 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="controls-bar svelte-1yb49kk"><div class="filter-pills svelte-1yb49kk"><!--[-->`);
      const each_array = ensure_array_like(categories);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let cat = each_array[$$index];
        const count = getCategoryCount(cat.slug);
        if (cat.slug === "all" || count > 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<button${attr_class("m3-chip", void 0, { "active": activeCategory === cat.slug })}>`);
          if (cat.marker) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="cat-marker"${attr_style(`background-color: ${stringify(cat.marker)};`)} aria-hidden="true"></span>`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <span>${escape_html(cat.title)}</span> <span class="chip-count svelte-1yb49kk">${escape_html(count)}</span></button>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></div> <div class="view-toggle" role="group" aria-label="Display mode"><button type="button"${attr_class("view-toggle-btn", void 0, { "active": viewMode === "gallery" })}${attr("aria-pressed", viewMode === "gallery")}>Gallery</button> <button type="button"${attr_class("view-toggle-btn", void 0, { "active": viewMode === "index" })}${attr("aria-pressed", viewMode === "index")}>Index</button></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (filteredArtworks().length > 0) {
      $$renderer2.push("<!--[0-->");
      {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div${attr_class("masonry svelte-1yb49kk", void 0, {
          "is-3col": columnCount() === 3,
          "is-2col": columnCount() === 2,
          "is-1col": columnCount() === 1
        })}><!--[-->`);
        const each_array_1 = ensure_array_like(columns());
        for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
          let col = each_array_1[$$index_2];
          $$renderer2.push(`<div class="masonry-col svelte-1yb49kk"><!--[-->`);
          const each_array_2 = ensure_array_like(col);
          for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
            let artwork = each_array_2[$$index_1];
            ArtworkCard($$renderer2, { artwork, showPrice: true });
          }
          $$renderer2.push(`<!--]--></div>`);
        }
        $$renderer2.push(`<!--]--></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<p class="empty-state svelte-1yb49kk">No works currently available in this category. Please check back or <a href="/contact" class="svelte-1yb49kk">get in touch</a> for commissions and studio visits.</p>`);
    }
    $$renderer2.push(`<!--]--> <div class="collector-banner svelte-1yb49kk"><div class="banner-copy svelte-1yb49kk"><span class="mono-label banner-kicker svelte-1yb49kk">Private Viewing &amp; Commissions</span> <h2 class="svelte-1yb49kk">Looking for a specific size or wanting to view a piece in person?</h2> <p class="svelte-1yb49kk">Studio visits in Zaltbommel and framed delivery across Europe can be arranged directly.</p></div> <a href="/contact" class="btn btn-primary banner-cta svelte-1yb49kk">Arrange a Studio Inquiry</a></div> `);
    NewsletterStrip($$renderer2, {
      heading: "Early access to new works",
      copy: "Be notified first when new original paintings and mixed-media pieces leave the studio."
    });
    $$renderer2.push(`<!----></section></div>`);
  });
}
export {
  _page as default
};
