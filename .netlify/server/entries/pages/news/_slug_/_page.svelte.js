import { h as head, s as stringify, d as escape_html, f as derived } from "../../../../chunks/index.js";
import { C as Carousel } from "../../../../chunks/Carousel.js";
import { N as NewsletterStrip } from "../../../../chunks/NewsletterStrip.js";
import { S as SEO, h as html } from "../../../../chunks/SEO.js";
import { c as assetUrl } from "../../../../chunks/directus.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let formattedDate = derived(() => () => {
      const d = data.item.date_published || data.item.date_created;
      if (!d) return "";
      return new Date(d).toLocaleDateString("en-US", { month: "long", year: "numeric" }).toUpperCase();
    });
    let readTime = derived(() => () => {
      if (!data.item.body) return "3 MIN READ";
      const text = data.item.body.replace(/<[^>]*>/g, "");
      const words = text.split(/\s+/).length;
      const minutes = Math.max(1, Math.ceil(words / 200));
      return `${minutes} MIN READ`;
    });
    let images = derived(() => (data.item.images || []).map((img) => assetUrl(img.directus_files_id, { width: "1400", quality: "90", format: "webp" })).filter(Boolean));
    let thumbnails = derived(() => (data.item.images || []).map((img) => assetUrl(img.directus_files_id, {
      width: "200",
      height: "160",
      fit: "cover",
      quality: "70",
      format: "webp"
    })).filter(Boolean));
    let ogImage = derived(() => data.item.images?.[0]?.directus_files_id ? assetUrl(data.item.images[0].directus_files_id, {
      width: "1200",
      height: "630",
      fit: "cover",
      quality: "85",
      format: "webp"
    }) : "");
    head("1gyup5m", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(data.item.title)} — ${escape_html(data.siteName)}</title>`);
      });
    });
    SEO($$renderer2, {
      title: `${stringify(data.item.title)} — ${stringify(data.siteName)}`,
      description: data.item.excerpt || data.item.title,
      image: ogImage(),
      type: "article"
    });
    $$renderer2.push(`<!----> <article class="article-page svelte-1gyup5m"><div class="container"><div class="article-top-bar svelte-1gyup5m"><a href="/news" class="m3-back-btn">← Back to News</a></div> <div class="article-header svelte-1gyup5m"><h1 class="article-title svelte-1gyup5m">${escape_html(data.item.title)}</h1> <div class="article-meta mono-label svelte-1gyup5m">`);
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
      $$renderer2.push(`<div class="article-carousel svelte-1gyup5m">`);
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
    if (data.item.body) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="article-body svelte-1gyup5m">${html(data.item.body)}</div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    NewsletterStrip($$renderer2, {
      compact: true,
      heading: "Studio notes in your inbox",
      copy: "Occasional letters when new paintings, stories, or exhibitions arrive."
    });
    $$renderer2.push(`<!----></div></article>`);
  });
}
export {
  _page as default
};
