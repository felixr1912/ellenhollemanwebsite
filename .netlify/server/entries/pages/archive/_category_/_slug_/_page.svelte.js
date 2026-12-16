import { h as head, s as stringify, b as attr_style, d as escape_html, f as derived } from "../../../../../chunks/index.js";
import { C as Carousel } from "../../../../../chunks/Carousel.js";
import { S as SEO, h as html } from "../../../../../chunks/SEO.js";
import { b as assetUrl } from "../../../../../chunks/directus.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const markerVars = {
      "cultural-productions": "var(--cat-cultural-productions)",
      "urban-activism": "var(--cat-urban-activism)",
      "spatial-design": "var(--cat-spatial-design)",
      "specials": "var(--cat-specials)"
    };
    let markerColor = derived(() => markerVars[data.category] || "var(--md-outline)");
    let images = derived(() => (data.item.images || []).map((img) => assetUrl(img.directus_files_id, { width: "1400", quality: "90", format: "webp" })).filter(Boolean));
    let thumbnails = derived(() => (data.item.images || []).map((img) => assetUrl(img.directus_files_id, {
      width: "200",
      height: "160",
      fit: "cover",
      quality: "70",
      format: "webp"
    })).filter(Boolean));
    let formattedDate = derived(() => () => {
      if (!data.item.date_published && !data.item.date_created) return "";
      const d = new Date(data.item.date_published || data.item.date_created);
      return d.toLocaleDateString("en-US", { month: "long", year: "numeric" }).toUpperCase();
    });
    let readTime = derived(() => () => {
      if (!data.item.description) return "3 MIN READ";
      const text = data.item.description.replace(/<[^>]*>/g, "");
      const words = text.split(/\s+/).length;
      const minutes = Math.max(1, Math.ceil(words / 200));
      return `${minutes} MIN READ`;
    });
    head("1idzbo2", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(data.item.title)} — ${escape_html(data.categoryTitle)} — ${escape_html(data.siteName)}</title>`);
      });
    });
    SEO($$renderer2, {
      title: `${stringify(data.item.title)} — ${stringify(data.categoryTitle)} — ${stringify(data.siteName)}`,
      description: `${stringify(data.item.title)} — ${stringify(data.categoryTitle)} project by Ellen Holleman.`,
      image: data.item.images?.[0]?.directus_files_id ? assetUrl(data.item.images[0].directus_files_id, {
        width: "1200",
        height: "630",
        fit: "cover",
        quality: "85",
        format: "webp"
      }) : "",
      type: "article"
    });
    $$renderer2.push(`<!----> <article class="article-page svelte-1idzbo2"><div class="container"><div class="article-top-bar svelte-1idzbo2"><a href="/archive" class="m3-back-btn">← Back to Archive</a></div> <div class="article-header svelte-1idzbo2"><div class="category-row mono-label svelte-1idzbo2"><span class="cat-marker"${attr_style(`background-color: ${stringify(markerColor())};`)} aria-hidden="true"></span> <span>${escape_html(data.categoryTitle)}</span></div> <h1 class="article-title svelte-1idzbo2">${escape_html(data.item.title)}</h1> <div class="article-meta mono-label svelte-1idzbo2">`);
    if (formattedDate()()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span>${escape_html(formattedDate()())}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (formattedDate()()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span>·</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <span>${escape_html(readTime()())}</span></div></div> `);
    if (images().length > 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="article-carousel svelte-1idzbo2">`);
      Carousel($$renderer2, {
        images: images(),
        thumbnails: thumbnails(),
        alt: data.item.title,
        autoplay: false,
        showThumbnails: images().length > 1
      });
      $$renderer2.push(`<!----></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (data.item.description) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="article-body svelte-1idzbo2">${html(data.item.description)}</div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></article>`);
  });
}
export {
  _page as default
};
