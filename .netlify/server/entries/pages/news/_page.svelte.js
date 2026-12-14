import { h as head, s as stringify, d as escape_html, e as ensure_array_like, c as attr, f as derived } from "../../../chunks/index.js";
import { S as SEO } from "../../../chunks/SEO.js";
import { c as assetUrl } from "../../../chunks/directus.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let sortedItems = derived(
      () => [...data.items].sort((a, b) => new Date(b.date_published || b.date_created) - new Date(a.date_published || a.date_created))
    );
    function formatDate(dateStr) {
      if (!dateStr) return "";
      return new Date(dateStr).toLocaleDateString("en-US", { month: "long", year: "numeric" }).toUpperCase();
    }
    function formatCategory(cat) {
      if (!cat) return "";
      return cat.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
    }
    function readTime(body) {
      if (!body) return "";
      const words = body.replace(/<[^>]*>/g, "").split(/\s+/).length;
      const mins = Math.max(1, Math.ceil(words / 200));
      return `${mins} MIN READ`;
    }
    head("1gc460s", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(data.pageTitles.news)} — ${escape_html(data.siteName)}</title>`);
      });
    });
    SEO($$renderer2, {
      title: `${stringify(data.pageTitles.news)} — ${stringify(data.siteName)}`,
      description: "News, updates, and newsletters from Ellen Holleman — visual artist."
    });
    $$renderer2.push(`<!----> <div class="container"><section class="news-section svelte-1gc460s"><div class="page-header svelte-1gc460s"><div class="page-header-title"><h1 class="page-title svelte-1gc460s">${escape_html(data.pageTitles.news)}</h1> <p class="page-subtitle svelte-1gc460s">Studio notes and publications</p></div> <button class="sort-btn mono-label svelte-1gc460s" aria-label="Toggle sort order"><span>${escape_html("Newest first ↓")}</span></button></div> `);
    if (sortedItems().length > 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<ul class="news-list svelte-1gc460s"><!--[-->`);
      const each_array = ensure_array_like(sortedItems());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        const firstImage = item.images?.[0]?.directus_files_id;
        const thumb = firstImage ? assetUrl(firstImage, {
          width: "320",
          height: "240",
          fit: "cover",
          quality: "82",
          format: "webp"
        }) : "";
        $$renderer2.push(`<li class="news-item svelte-1gc460s"><a${attr("href", `/news/${stringify(item.slug)}`)} class="news-link svelte-1gc460s"><div class="news-content svelte-1gc460s"><h2 class="news-title svelte-1gc460s">${escape_html(item.title)}</h2> <div class="news-meta mono-label svelte-1gc460s">`);
        if (item.category) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span class="meta-tag svelte-1gc460s">${escape_html(formatCategory(item.category))}</span>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (item.date_published || item.date_created) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span>${escape_html(formatDate(item.date_published || item.date_created))}</span>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (item.body) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span>${escape_html(readTime(item.body))}</span>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div></div> <div class="news-trailing svelte-1gc460s">`);
        if (thumb) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="news-thumb svelte-1gc460s"><img${attr("src", thumb)}${attr("alt", item.title)} loading="lazy" draggable="false" class="svelte-1gc460s"/></div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <span class="news-arrow mono-label svelte-1gc460s" aria-hidden="true">→</span></div></a></li>`);
      }
      $$renderer2.push(`<!--]--></ul>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<p class="empty-state svelte-1gc460s">No posts yet, check back soon.</p>`);
    }
    $$renderer2.push(`<!--]--></section></div>`);
  });
}
export {
  _page as default
};
