import { h as head, s as stringify, d as escape_html, a as attr_class, c as attr, e as ensure_array_like, b as attr_style, f as derived } from "../../../chunks/index.js";
import { A as ArtworkCard } from "../../../chunks/ArtworkCard.js";
import "../../../chunks/directus.js";
import "../../../chunks/ArtworkIndexList.svelte_svelte_type_style_lang.js";
import { S as SEO } from "../../../chunks/SEO.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let activeCategory = "all";
    let activeAvailability = "all";
    let viewMode = "gallery";
    const categories = [
      { slug: "all", title: "All", marker: null },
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
      { slug: "murals", title: "Murals", marker: "var(--cat-murals)" },
      {
        slug: "portraits",
        title: "Portraits",
        marker: "var(--cat-portraits)"
      }
    ];
    const availabilities = [
      { slug: "all", title: "All Works" },
      { slug: "available", title: "Available" },
      { slug: "private", title: "Private Collection" }
    ];
    function getCategoryCount(slug) {
      if (slug === "all") return data.artworks.length;
      return data.artworks.filter((a) => a.category === slug).length;
    }
    function getAvailabilityCount(slug) {
      if (slug === "all") return data.artworks.length;
      if (slug === "available") return data.artworks.filter((a) => a.availability === "available").length;
      if (slug === "private") return data.artworks.filter((a) => a.availability === "private_collection").length;
      return 0;
    }
    let filteredArtworks = derived(() => {
      let result = data.artworks;
      return result;
    });
    let columnCount = derived(() => {
      return 3;
    });
    let columns = derived(() => {
      const cols = Array.from({ length: columnCount() }, () => []);
      filteredArtworks().forEach((item, i) => cols[i % columnCount()].push(item));
      return cols;
    });
    head("1uo84gz", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(data.pageTitles.portfolio)} — ${escape_html(data.siteName)}</title>`);
      });
    });
    SEO($$renderer2, {
      title: `${stringify(data.pageTitles.portfolio)} — ${stringify(data.siteName)}`,
      description: "Explore the portfolio of Ellen Holleman — paintings, mixed media, portraits, and murals by a Dutch visual artist."
    });
    $$renderer2.push(`<!----> <div class="container"><section class="portfolio-section svelte-1uo84gz"><div class="page-header svelte-1uo84gz"><div><h1 class="page-title svelte-1uo84gz">${escape_html(data.pageTitles.portfolio)}</h1> <p class="page-subtitle svelte-1uo84gz">Paintings, mixed media, murals, and portraits</p></div> <div class="view-toggle" role="group" aria-label="Display mode"><button type="button"${attr_class("view-toggle-btn", void 0, { "active": viewMode === "gallery" })}${attr("aria-pressed", viewMode === "gallery")}>Gallery</button> <button type="button"${attr_class("view-toggle-btn", void 0, { "active": viewMode === "index" })}${attr("aria-pressed", viewMode === "index")}>Index</button></div></div> <div class="filters-bar svelte-1uo84gz"><div class="filter-group svelte-1uo84gz"><span class="filter-label mono-label svelte-1uo84gz">Medium</span> <div class="filter-pills svelte-1uo84gz"><!--[-->`);
    const each_array = ensure_array_like(categories);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let cat = each_array[$$index];
      $$renderer2.push(`<button${attr_class("m3-chip", void 0, { "active": activeCategory === cat.slug })}>`);
      if (cat.marker) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="cat-marker"${attr_style(`background-color: ${stringify(cat.marker)};`)} aria-hidden="true"></span>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <span>${escape_html(cat.title)}</span> <span class="chip-count svelte-1uo84gz">${escape_html(getCategoryCount(cat.slug))}</span></button>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="filter-group svelte-1uo84gz"><span class="filter-label mono-label svelte-1uo84gz">Status</span> <div class="filter-pills svelte-1uo84gz"><!--[-->`);
    const each_array_1 = ensure_array_like(availabilities);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let avail = each_array_1[$$index_1];
      $$renderer2.push(`<button${attr_class("m3-chip", void 0, { "active": activeAvailability === avail.slug })}><span>${escape_html(avail.title)}</span> `);
      if (getAvailabilityCount(avail.slug) > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="chip-count svelte-1uo84gz">${escape_html(getAvailabilityCount(avail.slug))}</span>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></button>`);
    }
    $$renderer2.push(`<!--]--></div></div></div> `);
    if (filteredArtworks().length > 0) {
      $$renderer2.push("<!--[0-->");
      {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div${attr_class("masonry svelte-1uo84gz", void 0, {
          "is-3col": columnCount() === 3,
          "is-2col": columnCount() === 2,
          "is-1col": columnCount() === 1
        })}><!--[-->`);
        const each_array_2 = ensure_array_like(columns());
        for (let $$index_3 = 0, $$length = each_array_2.length; $$index_3 < $$length; $$index_3++) {
          let col = each_array_2[$$index_3];
          $$renderer2.push(`<div class="masonry-col svelte-1uo84gz"><!--[-->`);
          const each_array_3 = ensure_array_like(col);
          for (let $$index_2 = 0, $$length2 = each_array_3.length; $$index_2 < $$length2; $$index_2++) {
            let artwork = each_array_3[$$index_2];
            ArtworkCard($$renderer2, { artwork });
          }
          $$renderer2.push(`<!--]--></div>`);
        }
        $$renderer2.push(`<!--]--></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<p class="empty-state svelte-1uo84gz">No artworks match the selected filters.</p>`);
    }
    $$renderer2.push(`<!--]--></section></div>`);
  });
}
export {
  _page as default
};
