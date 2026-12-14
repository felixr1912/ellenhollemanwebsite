import { c as attr, e as ensure_array_like, a as attr_class, d as escape_html, f as derived, s as stringify } from "./index.js";
function Carousel($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      images = [],
      thumbnails = [],
      alt = "",
      autoplay = true,
      interval = 5e3,
      showThumbnails = false,
      expressive = false,
      onSlideChange = null,
      onImageClick = null
    } = $$props;
    let trackIndex = 0;
    let realIndex = derived(() => images.length > 0 ? trackIndex % images.length : 0);
    if (images.length === 1) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="carousel-wrapper svelte-8ojyxu"><div class="carousel single svelte-8ojyxu" role="region" aria-label="Image">`);
      if (onImageClick) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<button type="button" class="single-image clickable svelte-8ojyxu" aria-label="Inspect full-screen image"><img${attr("src", images[0])}${attr("alt", `${stringify(alt)} - Image 1`)} loading="eager" draggable="false" class="svelte-8ojyxu"/></button>`);
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="single-image svelte-8ojyxu"><img${attr("src", images[0])}${attr("alt", `${stringify(alt)} - Image 1`)} loading="eager" draggable="false" class="svelte-8ojyxu"/></div>`);
      }
      $$renderer2.push(`<!--]--></div></div>`);
    } else if (images.length > 1 && expressive) {
      $$renderer2.push("<!--[1-->");
      $$renderer2.push(`<div class="carousel-wrapper svelte-8ojyxu"><div class="hero-stage svelte-8ojyxu" role="region" aria-label="Featured artwork carousel"><!--[-->`);
      const each_array = ensure_array_like(images);
      for (let i = 0, $$length = each_array.length; i < $$length; i++) {
        let src = each_array[i];
        $$renderer2.push(`<div${attr_class("slide svelte-8ojyxu", void 0, { "active": i === realIndex() })}><img${attr("src", src)}${attr("alt", `${stringify(alt)} - Image ${stringify(i + 1)}`)}${attr("loading", i < 2 ? "eager" : "lazy")} draggable="false" class="svelte-8ojyxu"/></div>`);
      }
      $$renderer2.push(`<!--]--></div> <div class="hero-bar svelte-8ojyxu"><div class="hero-meta svelte-8ojyxu"><span class="mono-label hero-counter svelte-8ojyxu">${escape_html(String(realIndex() + 1).padStart(2, "0"))} / ${escape_html(String(images.length).padStart(2, "0"))}</span> `);
      if (autoplay) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<button type="button" class="hero-pause mono-label svelte-8ojyxu"${attr("aria-label", "Pause slideshow")}>${escape_html("Pause")}</button>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div> <div class="hero-nav svelte-8ojyxu"><button type="button" class="hero-nav-btn mono-label svelte-8ojyxu" aria-label="Previous image">← Prev</button> <button type="button" class="hero-nav-btn mono-label svelte-8ojyxu" aria-label="Next image">Next →</button></div></div></div>`);
    } else if (images.length > 1) {
      $$renderer2.push("<!--[2-->");
      $$renderer2.push(`<div class="carousel-wrapper svelte-8ojyxu"><div class="carousel svelte-8ojyxu" role="region" aria-label="Image carousel">`);
      if (onImageClick) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="carousel-viewport clickable svelte-8ojyxu" title="Click to inspect artwork"><!--[-->`);
        const each_array_1 = ensure_array_like(images);
        for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
          let src = each_array_1[i];
          $$renderer2.push(`<div${attr_class("slide svelte-8ojyxu", void 0, { "active": i === realIndex() })}><img${attr("src", src)}${attr("alt", `${stringify(alt)} - Image ${stringify(i + 1)}`)}${attr("loading", i === 0 ? "eager" : "lazy")} draggable="false" class="svelte-8ojyxu"/></div>`);
        }
        $$renderer2.push(`<!--]--></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="carousel-viewport svelte-8ojyxu"><!--[-->`);
        const each_array_2 = ensure_array_like(images);
        for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
          let src = each_array_2[i];
          $$renderer2.push(`<div${attr_class("slide svelte-8ojyxu", void 0, { "active": i === realIndex() })}><img${attr("src", src)}${attr("alt", `${stringify(alt)} - Image ${stringify(i + 1)}`)}${attr("loading", i === 0 ? "eager" : "lazy")} draggable="false" class="svelte-8ojyxu"/></div>`);
        }
        $$renderer2.push(`<!--]--></div>`);
      }
      $$renderer2.push(`<!--]--> <button class="carousel-btn prev svelte-8ojyxu" aria-label="Previous image"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><polyline points="15 18 9 12 15 6"></polyline></svg></button> <button class="carousel-btn next svelte-8ojyxu" aria-label="Next image"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><polyline points="9 18 15 12 9 6"></polyline></svg></button> <div class="carousel-counter mono-label svelte-8ojyxu">${escape_html(String(realIndex() + 1).padStart(2, "0"))} / ${escape_html(String(images.length).padStart(2, "0"))}</div></div> `);
      if (showThumbnails && thumbnails.length > 1) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="carousel-thumbnails svelte-8ojyxu"><!--[-->`);
        const each_array_3 = ensure_array_like(thumbnails);
        for (let i = 0, $$length = each_array_3.length; i < $$length; i++) {
          let thumb = each_array_3[i];
          $$renderer2.push(`<button${attr_class("thumbnail svelte-8ojyxu", void 0, { "active": i === realIndex() })}${attr("aria-label", `View image ${stringify(i + 1)}`)}><img${attr("src", thumb)}${attr("alt", `${stringify(alt)} - Thumbnail ${stringify(i + 1)}`)} draggable="false" class="svelte-8ojyxu"/></button>`);
        }
        $$renderer2.push(`<!--]--></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  Carousel as C
};
