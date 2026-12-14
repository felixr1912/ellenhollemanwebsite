import { c as attr, s as stringify, b as attr_style, d as escape_html, f as derived } from "./index.js";
import { c as assetUrl } from "./directus.js";
function ArtworkCard($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { artwork, showPrice = false } = $$props;
    let firstImage = derived(() => artwork.images?.[0]?.directus_files_id);
    let imageUrl = derived(() => firstImage() ? assetUrl(firstImage(), { width: "600", quality: "80", format: "webp" }) : "");
    const markerVars = {
      "paintings": "var(--cat-paintings)",
      "mixed-media": "var(--cat-mixed-media)",
      "portraits": "var(--cat-portraits)",
      "murals": "var(--cat-murals)"
    };
    let categoryLabel = derived(() => artwork.category ? artwork.category.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) : "");
    let markerColor = derived(() => markerVars[artwork.category] || "var(--md-outline)");
    let isAvailable = derived(() => artwork.availability === "available");
    let safeSlug = derived(() => (artwork.slug || String(artwork.id || "item")).replace(/[^a-zA-Z0-9_-]/g, "-"));
    $$renderer2.push(`<a${attr("href", `/portfolio/${stringify(artwork.category)}/${stringify(artwork.slug)}`)} class="artwork-card svelte-p97lhu"><div class="artwork-image-wrap svelte-p97lhu"${attr_style(`view-transition-name: artwork-${stringify(safeSlug())};`)}>`);
    if (imageUrl()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<img${attr("src", imageUrl())}${attr("alt", artwork.title)} loading="lazy" draggable="false" class="svelte-p97lhu"/>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <div class="wall-label svelte-p97lhu"><div class="label-top svelte-p97lhu"><h3 class="label-title svelte-p97lhu">${escape_html(artwork.title)}</h3> `);
    if (showPrice && artwork.price) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span class="label-price mono-label svelte-p97lhu">€${escape_html(artwork.price.toLocaleString())}</span>`);
    } else if (isAvailable()) {
      $$renderer2.push("<!--[1-->");
      $$renderer2.push(`<span class="available-square svelte-p97lhu" title="Available" aria-label="Available"></span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <div class="label-specs mono-label svelte-p97lhu">`);
    if (categoryLabel()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span class="spec-cat svelte-p97lhu"><span class="cat-marker"${attr_style(`background-color: ${stringify(markerColor())};`)} aria-hidden="true"></span> ${escape_html(categoryLabel())}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (artwork.dimensions) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span>· ${escape_html(artwork.dimensions)}</span>`);
    } else if (artwork.year) {
      $$renderer2.push("<!--[1-->");
      $$renderer2.push(`<span>· ${escape_html(artwork.year)}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (showPrice && artwork.materials) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span class="spec-materials svelte-p97lhu">· ${escape_html(artwork.materials)}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></div></a>`);
  });
}
export {
  ArtworkCard as A
};
