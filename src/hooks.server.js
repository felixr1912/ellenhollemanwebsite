import { building, dev } from "$app/environment";

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
  const response = await resolve(event);

  // Allow the site to be embedded in Directus live preview (iframe)
  response.headers.delete("X-Frame-Options");
  response.headers.delete("Content-Security-Policy");
  response.headers.set(
    "Content-Security-Policy",
    "frame-ancestors 'self' https://directus-production-fa1a.up.railway.app; default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' https://directus-production-fa1a.up.railway.app data: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://directus-production-fa1a.up.railway.app https://ellen-holleman-visual-artist.email-provider.eu; media-src 'self' https://directus-production-fa1a.up.railway.app; object-src 'none'",
  );

  // Cache public GET responses on Netlify's CDN so repeat visits and bots don't wake Directus
  // Prerendered pages (e.g. /sitemap.xml) can't read searchParams, and they're
  // served as static files anyway, so skip the check while building.
  const isPreview = !building && event.url.searchParams.has("preview");
  if (
    !dev &&
    !building &&
    !isPreview &&
    event.request.method === "GET" &&
    response.status === 200 &&
    !response.headers.has("cache-control")
  ) {
    response.headers.set(
      "Cache-Control",
      "public, max-age=60, s-maxage=300, stale-while-revalidate=86400",
    );
    response.headers.set(
      "Netlify-CDN-Cache-Control",
      "public, max-age=300, stale-while-revalidate=86400, durable",
    );
  }

  return response;
}
