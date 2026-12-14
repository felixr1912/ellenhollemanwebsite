import { h as head, s as stringify, c as attr, b as attr_style, a as attr_class, d as escape_html, f as derived } from "../../chunks/index.js";
import { C as Carousel } from "../../chunks/Carousel.js";
import { S as SEO } from "../../chunks/SEO.js";
import { c as assetUrl } from "../../chunks/directus.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let carouselImages = derived(() => data.carouselFileIds?.length > 0 ? data.carouselFileIds.map((id) => assetUrl(id, {
      width: "1600",
      height: "900",
      fit: "cover",
      quality: "85",
      format: "webp"
    })) : data.carouselArtworks.filter((a) => a.images?.length > 0).map((a) => assetUrl(a.images[0].directus_files_id, {
      width: "1600",
      height: "900",
      fit: "cover",
      quality: "85",
      format: "webp"
    })));
    let featuredArtwork = derived(() => data.featuredArtwork || null);
    let featuredImg = derived(() => featuredArtwork()?.images?.[0]?.directus_files_id ? assetUrl(featuredArtwork().images[0].directus_files_id, { width: "1200", quality: "90", format: "webp" }) : "");
    let featuredHref = derived(() => featuredArtwork()?.category && featuredArtwork()?.slug ? `/portfolio/${featuredArtwork().category}/${featuredArtwork().slug}` : "/portfolio");
    let featuredSafeSlug = derived(() => (featuredArtwork()?.slug || String(featuredArtwork()?.id || "featured")).replace(/[^a-zA-Z0-9_-]/g, "-"));
    let featuredSpecLine = derived(() => [
      featuredArtwork()?.materials,
      featuredArtwork()?.dimensions,
      featuredArtwork()?.year
    ].filter(Boolean).join(" · "));
    let eventDateText = derived(() => {
      if (!data.featuredEvent?.date) return "";
      const d = new Date(data.featuredEvent.date);
      if (Number.isNaN(d.getTime())) return "";
      return d.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }).toUpperCase();
    });
    let latestNewsDate = derived(() => {
      const raw = data.latestNews?.date_published || data.latestNews?.date_created;
      if (!raw) return "";
      const d = new Date(raw);
      if (Number.isNaN(d.getTime())) return "";
      return d.toLocaleDateString("en-US", { month: "long", year: "numeric" }).toUpperCase();
    });
    head("1uha8ag", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(data.siteName)} — ${escape_html(data.pageTitles.home)}</title>`);
      });
    });
    SEO($$renderer2, {
      title: `${stringify(data.siteName)} — ${stringify(data.pageTitles.home)}`,
      description: data.siteSettings?.description || "Ellen Holleman is a painter, mixed-media visual artist, and spatial designer based in Zaltbommel, Netherlands.",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: data.siteName,
        url: "https://www.ellenholleman.nl",
        description: data.siteSettings?.description || "Ellen Holleman is a painter, mixed-media visual artist, and spatial designer based in Zaltbommel, Netherlands.",
        author: {
          "@type": "Person",
          name: "Ellen Holleman",
          jobTitle: "Visual Artist"
        }
      }
    });
    $$renderer2.push(`<!----> <div class="home-gallery svelte-1uha8ag"><section class="hero container svelte-1uha8ag">`);
    if (carouselImages().length > 0) {
      $$renderer2.push("<!--[0-->");
      Carousel($$renderer2, {
        images: carouselImages(),
        alt: "Featured artwork by Ellen Holleman",
        interval: 6e3,
        expressive: true
      });
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></section> `);
    if (featuredArtwork()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<section class="featured-work container svelte-1uha8ag"><div class="featured-header svelte-1uha8ag"><span class="mono-label featured-kicker svelte-1uha8ag">Featured Work</span> <a href="/portfolio" class="mono-label featured-all-link svelte-1uha8ag">View All Works →</a></div> <div class="featured-stage svelte-1uha8ag"><a${attr("href", featuredHref())} class="featured-frame svelte-1uha8ag"${attr_style(`view-transition-name: artwork-${stringify(featuredSafeSlug())};`)}${attr("aria-label", `View ${stringify(featuredArtwork().title)}`)}>`);
      if (featuredImg()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<img${attr("src", featuredImg())}${attr("alt", featuredArtwork().title)} loading="lazy" draggable="false" class="svelte-1uha8ag"/>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></a> <div${attr_class("featured-details svelte-1uha8ag", void 0, { "has-image": Boolean(featuredImg()) })}><div class="featured-info svelte-1uha8ag"><h2 class="featured-title svelte-1uha8ag"><a${attr("href", featuredHref())} class="svelte-1uha8ag">${escape_html(featuredArtwork().title)}</a></h2> `);
      if (featuredSpecLine()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="featured-spec svelte-1uha8ag">${escape_html(featuredSpecLine())}</span>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div> <a${attr("href", featuredHref())} class="featured-link mono-label svelte-1uha8ag">View Work →</a></div></div></section>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <section class="ledger container svelte-1uha8ag"><div class="ledger-grid svelte-1uha8ag"><a href="/calendar" class="ledger-col svelte-1uha8ag"><div class="ledger-top svelte-1uha8ag"><span class="mono-label ledger-kicker svelte-1uha8ag">${escape_html(data.featuredEventStatus || "Exhibition Calendar")}</span> `);
    if (eventDateText()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span class="mono-label ledger-meta-tag svelte-1uha8ag">${escape_html(eventDateText())}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> `);
    if (data.featuredEvent) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<h2 class="ledger-heading svelte-1uha8ag">${escape_html(data.featuredEvent.title)}</h2> `);
      if (data.featuredEvent.location) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="ledger-meta svelte-1uha8ag">${escape_html(data.featuredEvent.location)}</p>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<h2 class="ledger-heading svelte-1uha8ag">Exhibitions &amp; Open Studios</h2> <p class="ledger-meta svelte-1uha8ag">Explore upcoming shows and past events</p>`);
    }
    $$renderer2.push(`<!--]--> <span class="ledger-link mono-label svelte-1uha8ag">View Calendar →</span></a> <a${attr("href", data.latestNews ? `/news/${data.latestNews.slug}` : "/news")} class="ledger-col svelte-1uha8ag"><div class="ledger-top svelte-1uha8ag"><span class="mono-label ledger-kicker svelte-1uha8ag">Latest from News</span> `);
    if (latestNewsDate()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span class="mono-label ledger-meta-tag svelte-1uha8ag">${escape_html(latestNewsDate())}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> `);
    if (data.latestNews) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<h2 class="ledger-heading svelte-1uha8ag">${escape_html(data.latestNews.title)}</h2>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<h2 class="ledger-heading svelte-1uha8ag">Studio Notes &amp; Publications</h2>`);
    }
    $$renderer2.push(`<!--]--> <span class="ledger-link mono-label svelte-1uha8ag">Read Story →</span></a> <a href="/available" class="ledger-col svelte-1uha8ag"><div class="ledger-top svelte-1uha8ag"><span class="mono-label ledger-kicker svelte-1uha8ag">Acquisitions</span> `);
    if (data.availableCount > 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span class="mono-label ledger-meta-tag svelte-1uha8ag">${escape_html(data.availableCount)} Available</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <h2 class="ledger-heading svelte-1uha8ag">Bring Original Art Home</h2> <p class="ledger-meta svelte-1uha8ag">Browse original paintings and mixed-media works currently available from the studio.</p> <span class="ledger-link mono-label svelte-1uha8ag">Available Works →</span></a></div></section></div>`);
  });
}
export {
  _page as default
};
