import { building, dev } from "$app/environment";
import { PUBLIC_DIRECTUS_URL } from "$env/static/public";

const MISSING_FILE_PATTERN = /\.[a-z0-9]{1,8}$/i;

function getDirectusOrigins() {
  const origins = new Set([
    "https://directus-production-fa1a.up.railway.app",
    "https://admin.ellenholleman.nl",
  ]);
  if (PUBLIC_DIRECTUS_URL) {
    try {
      origins.add(new URL(PUBLIC_DIRECTUS_URL).origin);
    } catch {
      // Ignore invalid URL strings; defaults remain in the allowlist.
    }
  }
  return [...origins].join(" ");
}

const directusOrigins = getDirectusOrigins();

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
  // Short-circuit unmatched file-like requests (e.g. legacy /wp-content/*.jpg, /.env)
  // so they never run SvelteKit SSR or wake Directus.
  if (
    event.route.id === null &&
    MISSING_FILE_PATTERN.test(event.url.pathname)
  ) {
    return new Response("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      },
    });
  }

  const response = await resolve(event);

  // Allow the site to be embedded in Directus live preview (iframe)
  response.headers.delete("X-Frame-Options");
  response.headers.delete("Content-Security-Policy");
  response.headers.set(
    "Content-Security-Policy",
    `frame-ancestors 'self' ${directusOrigins}; default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' ${directusOrigins} data: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' ${directusOrigins} https://ellen-holleman-visual-artist.email-provider.eu; media-src 'self' ${directusOrigins}; object-src 'none'`,
  );

  // Cache public GET/HEAD responses on Netlify's CDN so repeat visits and bots don't wake Directus.
  // Prerendered pages (e.g. /sitemap.xml) can't read searchParams, and they're
  // served as static files anyway, so skip the check while building.
  const isPreview = !building && event.url.searchParams.has("preview");
  if (
    !dev &&
    !building &&
    (event.request.method === "GET" || event.request.method === "HEAD")
  ) {
    if (event.locals.directusError) {
      response.headers.set("Cache-Control", "no-store");
      response.headers.set("Netlify-CDN-Cache-Control", "no-store");
    } else if (
      !isPreview &&
      event.route.id !== null &&
      response.status === 200 &&
      !response.headers.has("cache-control")
    ) {
      response.headers.set("Cache-Control", "public, max-age=60, must-revalidate");
      response.headers.set(
        "Netlify-CDN-Cache-Control",
        "public, durable, s-maxage=300, stale-while-revalidate=86400",
      );
      response.headers.set("Netlify-Cache-Tag", "cms");
      response.headers.set(
        "Netlify-Vary",
        "query=x-sveltekit-invalidated|preview",
      );
    }
  }

  return response;
}
