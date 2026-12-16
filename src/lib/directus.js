import { createDirectus, rest, readItems, readSingleton } from "@directus/sdk";
import { dev } from "$app/environment";
import { PUBLIC_DIRECTUS_URL } from "$env/static/public";

/**
 * Directus client for fetching CMS content.
 *
 * Expected Directus Collections:
 *
 * 1. "artworks" (collection)
 *    - id, status, sort, title, slug, category (paintings|mixed-media|portraits|murals),
 *      materials, dimensions, year, collection_name, price, description (WYSIWYG),
 *      availability (available|sold|private_collection)
 *    - images: many-to-many relation via "artworks_files" junction
 *
 * 2. "archive_items" (collection)
 *    - id, status, sort, title, slug, category (cultural-productions|urban-activism|spatial-design|specials),
 *      description (WYSIWYG)
 *    - images: many-to-many relation via "archive_items_files" junction
 *
 * 3. "events" (collection)
 *    - id, status, title, date (date), end_date (date, optional), start_time (string), end_time (string), location, info (text),
 *      link (string), link_text, year (integer)
 *    - image: single file (many-to-one to directus_files)
 *    - video (string, optional embed URL)
 *
 * 4. "about" (singleton)
 *    - id, title, body (WYSIWYG), artist_statement (WYSIWYG),
 *      cv_file (file), image1, image2, image3, image4 (files)
 *
 * 5. "site_settings" (singleton)
 *    - id, site_title, description, email,
 *      social_facebook, social_instagram, social_linkedin
 *    - page_title_home, page_title_portfolio, page_title_archive,
 *      page_title_calendar, page_title_about, page_title_contact,
 *      page_title_available (all optional string fields for CMS-editable page titles)
 *
 * 6. "pages" (collection) — for static pages like copyright, privacy, terms
 *    - id, status, title, slug, body (WYSIWYG)
 *
 * 7. "homepage_settings" (singleton)
 *    - id
 *    - carousel_artworks: many-to-many relation with directus_files (direct file links for carousel)
 *      → links to artworks collection, controls which artworks appear in the hero carousel
 *    - featured_artwork: many-to-one relation to artworks (or artwork id/slug/title string)
 *      → selects the single Featured Work showcased on the homepage
 *
 * 8. "news_items" (collection)
 *    - id, status, title, slug, body (WYSIWYG), excerpt (text, optional)
 *    - date_published (datetime)
 *    - image: single file (many-to-one to directus_files)
 */

const directusBaseUrl = PUBLIC_DIRECTUS_URL.replace(/\/$/, "");
const directus = createDirectus(directusBaseUrl).with(rest());

export default directus;

// Helper to build asset URLs (routed via Netlify Image CDN in production)
export function assetUrl(fileId, params = {}) {
  if (!fileId) return "";
  const id = typeof fileId === "object" ? fileId.id : fileId;
  if (!id) return "";

  const version =
    params.v || (typeof fileId === "object" ? fileId.modified_on : null);
  const baseAssetUrl = `${directusBaseUrl}/assets/${id}`;
  const rawUrl = version
    ? `${baseAssetUrl}?v=${encodeURIComponent(version)}`
    : baseAssetUrl;
  const hasImageParams = Boolean(
    params.width ||
      params.height ||
      params.fit ||
      params.quality ||
      params.format,
  );

  // Preserve raw asset downloads (e.g. CV PDFs) without Image CDN transformation.
  if (!hasImageParams) {
    return rawUrl;
  }

  // Plain `vite dev` does not serve `/.netlify/images`; use Directus directly locally.
  if (dev) {
    const searchParams = new URLSearchParams();
    if (params.width) searchParams.set("width", String(params.width));
    if (params.height) searchParams.set("height", String(params.height));
    if (params.fit) searchParams.set("fit", params.fit);
    if (params.quality) searchParams.set("quality", String(params.quality));
    if (params.format) searchParams.set("format", params.format);
    if (version) searchParams.set("v", String(version));
    const qs = searchParams.toString();
    return `${baseAssetUrl}${qs ? "?" + qs : ""}`;
  }

  const imageParams = new URLSearchParams({ url: rawUrl });
  if (params.width) imageParams.set("w", String(params.width));
  if (params.height) imageParams.set("h", String(params.height));
  if (params.fit && (params.fit !== "cover" || (params.width && params.height))) {
    imageParams.set("fit", params.fit);
  }
  if (params.quality) imageParams.set("q", String(params.quality));
  if (params.format) imageParams.set("fm", params.format);

  return `/.netlify/images?${imageParams.toString()}`;
}

// Safe wrapper — returns fallback on any Directus error
async function safe(fn, fallback = []) {
  try {
    return await fn();
  } catch (err) {
    const msg = err?.errors?.[0]?.message || err?.message || String(err);
    console.warn("[Directus] Falling back to default:", msg);
    return fallback;
  }
}

// Fetch all artworks, optionally filtered by category
export async function getArtworks(category = null, availableOnly = false) {
  return safe(async () => {
    const filter = { status: { _eq: "published" } };
    if (category) filter.category = { _eq: category };
    if (availableOnly) filter.availability = { _eq: "available" };

    return directus.request(
      readItems("artworks", {
        filter,
        sort: ["sort", "title"],
        fields: [
          "*",
          {
            images: [
              {
                directus_files_id: [
                  "id",
                  "title",
                  "width",
                  "height",
                  "modified_on",
                ],
              },
            ],
          },
        ],
        limit: -1,
      }),
    );
  });
}

// Fetch a single artwork by slug
export async function getArtwork(slug) {
  return safe(async () => {
    const items = await directus.request(
      readItems("artworks", {
        filter: { slug: { _eq: slug }, status: { _eq: "published" } },
        fields: [
          "*",
          {
            images: [
              {
                directus_files_id: [
                  "id",
                  "title",
                  "width",
                  "height",
                  "modified_on",
                ],
              },
            ],
          },
        ],
        limit: 1,
      }),
    );
    return items?.[0] || null;
  }, null);
}

// Fetch archive items
export async function getArchiveItems(category = null) {
  return safe(async () => {
    const filter = { status: { _eq: "published" } };
    if (category) filter.category = { _eq: category };

    return directus.request(
      readItems("archive_items", {
        filter,
        sort: ["sort", "title"],
        fields: [
          "*",
          {
            images: [
              {
                directus_files_id: [
                  "id",
                  "title",
                  "width",
                  "height",
                  "modified_on",
                ],
              },
            ],
          },
        ],
        limit: -1,
      }),
    );
  });
}

// Fetch a single archive item
export async function getArchiveItem(slug) {
  return safe(async () => {
    const items = await directus.request(
      readItems("archive_items", {
        filter: { slug: { _eq: slug }, status: { _eq: "published" } },
        fields: [
          "*",
          {
            images: [
              {
                directus_files_id: [
                  "id",
                  "title",
                  "width",
                  "height",
                  "modified_on",
                ],
              },
            ],
          },
        ],
        limit: 1,
      }),
    );
    return items?.[0] || null;
  }, null);
}

// Fetch events, optionally by year
export async function getEvents(year = null) {
  return safe(async () => {
    const filter = { status: { _eq: "published" } };
    if (year) filter.year = { _eq: year };

    return directus.request(
      readItems("events", {
        filter,
        sort: ["-date"],
        fields: [
          "*",
          { image: ["id", "title", "width", "height", "modified_on"] },
        ],
        limit: -1,
      }),
    );
  });
}

// Fetch about singleton
export async function getAbout() {
  return safe(async () => {
    return directus.request(
      readSingleton("about", {
        fields: [
          "*",
          { image1: ["id", "title", "modified_on"] },
          { image2: ["id", "title", "modified_on"] },
          { image3: ["id", "title", "modified_on"] },
          { image4: ["id", "title", "modified_on"] },
          { cv_file: ["id", "title", "filename_download", "modified_on"] },
        ],
      }),
    );
  }, null);
}

// Fetch site settings singleton
export async function getSiteSettings() {
  return safe(async () => {
    return directus.request(readSingleton("site_settings"));
  }, null);
}

// Fetch a static page by slug
export async function getPage(slug) {
  return safe(async () => {
    const items = await directus.request(
      readItems("pages", {
        filter: { slug: { _eq: slug }, status: { _eq: "published" } },
        limit: 1,
      }),
    );
    return items?.[0] || null;
  }, null);
}

// Get unique years from events
export async function getEventYears() {
  return safe(async () => {
    const events = await getEvents();
    const years = [...new Set(events.map((e) => e.year))].sort((a, b) => b - a);
    return years;
  });
}

// Get portfolio categories with their first artwork image for links
export async function getPortfolioCategories() {
  const categories = [
    { slug: "paintings", title: "Paintings" },
    { slug: "mixed-media", title: "Mixed Media" },
    { slug: "portraits", title: "Portraits" },
    { slug: "murals", title: "Murals" },
  ];

  return safe(
    async () => {
      return Promise.all(
        categories.map(async (cat) => {
          const items = await directus.request(
            readItems("artworks", {
              filter: {
                category: { _eq: cat.slug },
                status: { _eq: "published" },
              },
              sort: ["sort"],
              fields: [{ images: [{ directus_files_id: ["id", "modified_on"] }] }],
              limit: 1,
            }),
          );
          const firstImage =
            items?.[0]?.images?.[0]?.directus_files_id || null;
          return { ...cat, image: firstImage };
        }),
      );
    },
    categories.map((c) => ({ ...c, image: null })),
  );
}

// Get archive categories with first image
export async function getArchiveCategories() {
  const categories = [
    { slug: "cultural-productions", title: "Cultural Productions" },
    { slug: "urban-activism", title: "Urban Activism" },
    { slug: "spatial-design", title: "Spatial Design" },
    { slug: "specials", title: "Specials" },
  ];

  return safe(
    async () => {
      return Promise.all(
        categories.map(async (cat) => {
          const items = await directus.request(
            readItems("archive_items", {
              filter: {
                category: { _eq: cat.slug },
                status: { _eq: "published" },
              },
              sort: ["sort"],
              fields: [{ images: [{ directus_files_id: ["id", "modified_on"] }] }],
              limit: 1,
            }),
          );
          const firstImage =
            items?.[0]?.images?.[0]?.directus_files_id || null;
          return { ...cat, image: firstImage };
        }),
      );
    },
    categories.map((c) => ({ ...c, image: null })),
  );
}

// Fetch news items
export async function getNewsItems() {
  return safe(async () => {
    return directus.request(
      readItems("news_items", {
        filter: { status: { _eq: "published" } },
        sort: ["-date_published"],
        fields: [
          "*",
          {
            images: [
              {
                directus_files_id: [
                  "id",
                  "title",
                  "width",
                  "height",
                  "modified_on",
                ],
              },
            ],
          },
        ],
        limit: -1,
      }),
    );
  });
}

// Fetch a single news item by slug
export async function getNewsItem(slug) {
  return safe(async () => {
    const items = await directus.request(
      readItems("news_items", {
        filter: { slug: { _eq: slug }, status: { _eq: "published" } },
        fields: [
          "*",
          {
            images: [
              {
                directus_files_id: [
                  "id",
                  "title",
                  "width",
                  "height",
                  "modified_on",
                ],
              },
            ],
          },
        ],
        limit: 1,
      }),
    );
    return items?.[0] || null;
  }, null);
}

// Fetch homepage settings singleton (carousel artworks + featured_artwork)
export async function getHomepageSettings() {
  return safe(async () => {
    return directus.request(
      readSingleton("homepage_settings", {
        fields: [
          "*",
          {
            carousel_artworks: [
              "id",
              {
                directus_files_id: [
                  "id",
                  "title",
                  "width",
                  "height",
                  "modified_on",
                ],
              },
            ],
          },
        ],
      }),
    );
  }, null);
}
