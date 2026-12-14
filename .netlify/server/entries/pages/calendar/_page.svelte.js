import { a as attr_class, d as escape_html, c as attr, b as attr_style, f as derived, h as head, s as stringify, e as ensure_array_like } from "../../../chunks/index.js";
import { c as assetUrl } from "../../../chunks/directus.js";
import { h as html, S as SEO } from "../../../chunks/SEO.js";
import { N as NewsletterStrip } from "../../../chunks/NewsletterStrip.js";
function EventCard($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { event, upcoming = false, happeningNow = false } = $$props;
    let imgWidth = derived(() => typeof event.image === "object" ? Number(event.image?.width) || 0 : 0);
    let imgHeight = derived(() => typeof event.image === "object" ? Number(event.image?.height) || 0 : 0);
    let isTooSmall = derived(() => imgWidth() > 0 && imgWidth() < 180 || imgHeight() > 0 && imgHeight() < 120);
    let requestWidth = derived(() => imgWidth() > 0 ? String(Math.min(imgWidth(), 480)) : "480");
    let imageUrl = derived(() => event.image && !isTooSmall() ? assetUrl(event.image, { width: requestWidth(), quality: "85", format: "webp" }) : "");
    let imgMaxStyle = derived(() => imgWidth() > 0 && imgHeight() > 0 ? `max-width: min(100%, ${imgWidth()}px); max-height: min(100%, ${imgHeight()}px);` : "");
    let formattedDate = derived(() => () => {
      if (!event.date) return "";
      const opts = { month: "short", day: "numeric", year: "numeric" };
      const startStr = new Date(event.date).toLocaleDateString("en-US", opts).toUpperCase();
      if (event.end_date && event.end_date !== event.date) {
        const endStr = new Date(event.end_date).toLocaleDateString("en-US", opts).toUpperCase();
        return `${startStr} — ${endStr}`;
      }
      return startStr;
    });
    let formattedTime = derived(() => () => {
      const parts = [];
      if (event.start_time) parts.push(event.start_time);
      if (event.end_time) parts.push(event.end_time);
      return parts.join(" – ");
    });
    let eventType = derived(() => event.event_type || event.type || "");
    const MAX_WORDS = 28;
    let expanded = false;
    let infoWords = derived(() => event.info ? event.info.trim().split(/\s+/).filter(Boolean) : []);
    let isLongInfo = derived(() => infoWords().length > MAX_WORDS);
    let visibleInfo = derived(() => !isLongInfo() || expanded ? event.info : `${infoWords().slice(0, MAX_WORDS).join(" ")}…`);
    $$renderer2.push(`<article class="event-row svelte-14fxf3u"><div class="event-status-col svelte-14fxf3u"><div${attr_class("status-line mono-label svelte-14fxf3u", void 0, { "on-view": happeningNow })}>`);
    if (happeningNow) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span class="cat-marker" style="background-color: var(--cat-paintings);" aria-hidden="true"></span> <span>On View</span>`);
    } else if (upcoming) {
      $$renderer2.push("<!--[1-->");
      $$renderer2.push(`<span>Upcoming</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<span>Past</span>`);
    }
    $$renderer2.push(`<!--]--> `);
    if (eventType()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<span class="type-sep svelte-14fxf3u">· ${escape_html(eventType())}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> `);
    if (formattedDate()()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="event-dates mono-label svelte-14fxf3u">${escape_html(formattedDate()())}</div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (formattedTime()()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="event-time mono-label svelte-14fxf3u">${escape_html(formattedTime()())}</div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <div class="event-info svelte-14fxf3u"><h3 class="event-title svelte-14fxf3u">${escape_html(event.title)}</h3> `);
    if (event.location) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<p class="event-location mono-label svelte-14fxf3u">${escape_html(event.location)}</p>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (event.info) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<p class="event-text svelte-14fxf3u">${escape_html(visibleInfo())}</p>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (isLongInfo() || event.link) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="event-actions svelte-14fxf3u">`);
      if (isLongInfo()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<button type="button" class="read-more-btn mono-label svelte-14fxf3u"${attr("aria-expanded", expanded)}>${escape_html("Read more")}</button>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (event.link) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<a${attr("href", event.link)} target="_blank" rel="noopener" class="event-link mono-label svelte-14fxf3u">${escape_html(event.link_text || "Exhibition Details")} →</a>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> `);
    if (event.video || imageUrl()) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div${attr_class("event-media svelte-14fxf3u", void 0, { "is-video": Boolean(event.video) })}>`);
      if (event.video) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="event-video svelte-14fxf3u">${html(event.video)}</div>`);
      } else if (imageUrl()) {
        $$renderer2.push("<!--[1-->");
        $$renderer2.push(`<img${attr("src", imageUrl())}${attr("alt", event.title)}${attr_style(imgMaxStyle())} loading="lazy" draggable="false" class="svelte-14fxf3u"/>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></article>`);
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let activeFilter = "all";
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    function isHappening(event) {
      if (!event.date) return false;
      const start = new Date(event.date);
      start.setHours(0, 0, 0, 0);
      const end = event.end_date ? new Date(event.end_date) : new Date(event.date);
      end.setHours(23, 59, 59, 999);
      return today >= start && today <= end;
    }
    function isUpcoming(event) {
      if (!event.date) return false;
      if (isHappening(event)) return false;
      const start = new Date(event.date);
      return start > today;
    }
    function isPast(event) {
      if (!event.date) return false;
      const end = event.end_date ? new Date(event.end_date) : new Date(event.date);
      end.setHours(23, 59, 59, 999);
      return end < today;
    }
    function sortDate(event) {
      return new Date(event.end_date || event.date);
    }
    let sortedEvents = derived(() => [...data.events].sort((a, b) => sortDate(b) - sortDate(a)));
    let happeningCount = derived(() => sortedEvents().filter((e) => isHappening(e)).length);
    let upcomingCount = derived(() => sortedEvents().filter((e) => isUpcoming(e)).length);
    let pastCount = derived(() => sortedEvents().filter((e) => isPast(e)).length);
    let filteredEvents = derived(() => {
      return sortedEvents();
    });
    head("13luymz", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(data.pageTitles.calendar)} — ${escape_html(data.siteName)}</title>`);
      });
    });
    SEO($$renderer2, {
      title: `${stringify(data.pageTitles.calendar)} — ${stringify(data.siteName)}`,
      description: "Upcoming and past exhibitions, open studios, and events by Ellen Holleman, visual artist."
    });
    $$renderer2.push(`<!----> <div class="container"><section class="calendar-section svelte-13luymz"><div class="calendar-header svelte-13luymz"><h1 class="page-title svelte-13luymz">${escape_html(data.pageTitles.calendar)}</h1> <p class="page-subtitle svelte-13luymz">Current, upcoming, and past exhibitions</p></div> <div class="filter-pills svelte-13luymz"><button${attr_class("m3-chip", void 0, { "active": activeFilter === "all" })}>All Events <span class="chip-count svelte-13luymz">${escape_html(sortedEvents().length)}</span></button> `);
    if (happeningCount() > 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<button${attr_class("m3-chip happening", void 0, { "active": activeFilter === "happening" })}><span class="cat-marker" style="background-color: var(--cat-paintings);" aria-hidden="true"></span> On View <span class="chip-count svelte-13luymz">${escape_html(happeningCount())}</span></button>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <button${attr_class("m3-chip", void 0, { "active": activeFilter === "upcoming" })}>Upcoming <span class="chip-count svelte-13luymz">${escape_html(upcomingCount())}</span></button> <button${attr_class("m3-chip", void 0, { "active": activeFilter === "past" })}>Past <span class="chip-count svelte-13luymz">${escape_html(pastCount())}</span></button></div> `);
    if (filteredEvents().length > 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="events-list svelte-13luymz"><!--[-->`);
      const each_array = ensure_array_like(filteredEvents());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let event = each_array[$$index];
        EventCard($$renderer2, {
          event,
          upcoming: isUpcoming(event),
          happeningNow: isHappening(event)
        });
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<p class="empty-state svelte-13luymz">No events to show. Check back soon.</p>`);
    }
    $$renderer2.push(`<!--]--> `);
    NewsletterStrip($$renderer2, {
      heading: "Exhibition invitations",
      copy: "Receive a quiet note before upcoming exhibitions and open studios."
    });
    $$renderer2.push(`<!----></section></div>`);
  });
}
export {
  _page as default
};
