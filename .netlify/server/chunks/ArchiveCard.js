import { c as attr, s as stringify, b as attr_style, d as escape_html, f as derived } from "./index.js";
import { c as assetUrl } from "./directus.js";
import { h as html } from "./SEO.js";
function ArchiveCard($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { item, basePath = "/archive" } = $$props;
    let firstImage = derived(() => item.images?.[0]?.directus_files_id);
    let imageUrl = derived(() => firstImage() ? assetUrl(firstImage(), {
      width: "800",
      height: "500",
      fit: "cover",
      quality: "80",
      format: "webp"
    }) : "");
    let categoryLabel = derived(() => item.category ? item.category.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) : "");
    const markerVars = {
      "cultural-productions": "var(--cat-cultural-productions)",
      "urban-activism": "var(--cat-urban-activism)",
      "spatial-design": "var(--cat-spatial-design)",
      "specials": "var(--cat-specials)"
    };
    let markerColor = derived(() => markerVars[item.category] || "var(--md-outline)");
    let readTime = derived(() => () => {
      if (!item.description) return "";
      const words = item.description.replace(/<[^>]*>/g, "").split(/\s+/).length;
      const minutes = Math.max(1, Math.ceil(words / 200));
      return `${minutes} min read`;
    });
    let formattedDate = derived(() => item.date_created ? new Date(item.date_created).toLocaleDateString("en-US", { month: "long", year: "numeric" }).toUpperCase() : "");
    $$renderer2.push(`<a${attr("href", `${stringify(basePath)}/${stringify(item.category)}/${stringify(item.slug)}`)} class="archive-card svelte-dkti08"><div class="card-image svelte-dkti08">`);
    if (imageUrl()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<img${attr("src", imageUrl())}${attr("alt", item.title)} loading="lazy" draggable="false" class="svelte-dkti08"/>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <div class="card-body svelte-dkti08"><div class="card-meta mono-label svelte-dkti08">`);
    if (categoryLabel()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span class="meta-cat svelte-dkti08"><span class="cat-marker"${attr_style(`background-color: ${stringify(markerColor())};`)} aria-hidden="true"></span> ${escape_html(categoryLabel())}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (formattedDate()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span>· ${escape_html(formattedDate())}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (readTime()()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span>· ${escape_html(readTime()())}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <h3 class="card-title svelte-dkti08">${escape_html(item.title)}</h3> `);
    if (item.description) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<p class="card-excerpt svelte-dkti08">${html(item.description.replace(/<[^>]*>/g, "").substring(0, 150))}${escape_html(item.description.length > 150 ? "..." : "")}</p>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <span class="card-link mono-label svelte-dkti08">Read article →</span></div></a>`);
  });
}
export {
  ArchiveCard as A
};
