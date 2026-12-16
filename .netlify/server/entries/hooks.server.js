import { b as building } from "../chunks/environment.js";
import { P as PUBLIC_DIRECTUS_URL } from "../chunks/public.js";
const MISSING_FILE_PATTERN = /\.[a-z0-9]{1,8}$/i;
function getDirectusOrigins() {
  const origins = /* @__PURE__ */ new Set([
    "https://directus-production-fa1a.up.railway.app",
    "https://admin.ellenholleman.nl"
  ]);
  {
    try {
      origins.add(new URL(PUBLIC_DIRECTUS_URL).origin);
    } catch {
    }
  }
  return [...origins].join(" ");
}
const directusOrigins = getDirectusOrigins();
async function handle({ event, resolve }) {
  if (event.route.id === null && MISSING_FILE_PATTERN.test(event.url.pathname)) {
    return new Response("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=300"
      }
    });
  }
  const response = await resolve(event);
  response.headers.delete("X-Frame-Options");
  response.headers.delete("Content-Security-Policy");
  response.headers.set(
    "Content-Security-Policy",
    `frame-ancestors 'self' ${directusOrigins}; default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' ${directusOrigins} data: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' ${directusOrigins} https://ellen-holleman-visual-artist.email-provider.eu; media-src 'self' ${directusOrigins}; object-src 'none'`
  );
  const isPreview = !building && event.url.searchParams.has("preview");
  if (!building && (event.request.method === "GET" || event.request.method === "HEAD")) {
    if (event.locals.directusError) {
      response.headers.set("Cache-Control", "no-store");
      response.headers.set("Netlify-CDN-Cache-Control", "no-store");
    } else if (!isPreview && event.route.id !== null && response.status === 200 && !response.headers.has("cache-control")) {
      response.headers.set("Cache-Control", "public, max-age=60, must-revalidate");
      response.headers.set(
        "Netlify-CDN-Cache-Control",
        "public, durable, s-maxage=300, stale-while-revalidate=86400"
      );
      response.headers.set(
        "Netlify-Vary",
        "query=x-sveltekit-invalidated|preview"
      );
    }
  }
  return response;
}
export {
  handle
};
