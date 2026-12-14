import { b as building } from "../chunks/environment.js";
async function handle({ event, resolve }) {
  const response = await resolve(event);
  response.headers.delete("X-Frame-Options");
  response.headers.delete("Content-Security-Policy");
  response.headers.set(
    "Content-Security-Policy",
    "frame-ancestors 'self' https://directus-production-fa1a.up.railway.app; default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' https://directus-production-fa1a.up.railway.app data: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://directus-production-fa1a.up.railway.app https://ellen-holleman-visual-artist.email-provider.eu; media-src 'self' https://directus-production-fa1a.up.railway.app; object-src 'none'"
  );
  const isPreview = !building && event.url.searchParams.has("preview");
  if (!building && !isPreview && event.request.method === "GET" && response.status === 200 && !response.headers.has("cache-control")) {
    response.headers.set(
      "Cache-Control",
      "public, max-age=60, s-maxage=300, stale-while-revalidate=86400"
    );
    response.headers.set(
      "Netlify-CDN-Cache-Control",
      "public, max-age=300, stale-while-revalidate=86400, durable"
    );
  }
  return response;
}
export {
  handle
};
