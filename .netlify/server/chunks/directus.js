import { createDirectus, rest, readItems, readSingleton } from "@directus/sdk";
import { P as PUBLIC_DIRECTUS_URL } from "./public.js";
const directusBaseUrl = PUBLIC_DIRECTUS_URL.replace(/\/$/, "");
const directus = createDirectus(directusBaseUrl).with(rest());
function assetUrl(fileId, params = {}) {
  if (!fileId) return "";
  const id = typeof fileId === "object" ? fileId.id || fileId : fileId;
  if (!id) return "";
  const rawUrl = `${directusBaseUrl}/assets/${id}`;
  const hasImageParams = Boolean(
    params.width || params.height || params.fit || params.quality || params.format
  );
  if (!hasImageParams) {
    return rawUrl;
  }
  const imageParams = new URLSearchParams({ url: rawUrl });
  if (params.width) imageParams.set("w", String(params.width));
  if (params.height) imageParams.set("h", String(params.height));
  if (params.fit && (params.fit !== "cover" || params.width && params.height)) {
    imageParams.set("fit", params.fit);
  }
  if (params.quality) imageParams.set("q", String(params.quality));
  if (params.format) imageParams.set("fm", params.format);
  return `/.netlify/images?${imageParams.toString()}`;
}
async function safe(fn, fallback = []) {
  try {
    return await fn();
  } catch (err) {
    const msg = err?.errors?.[0]?.message || err?.message || String(err);
    console.warn("[Directus] Falling back to default:", msg);
    return fallback;
  }
}
async function getArtworks(category = null, availableOnly = false) {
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
            images: [{ directus_files_id: ["id", "title", "width", "height"] }]
          }
        ],
        limit: -1
      })
    );
  });
}
async function getArtwork(slug) {
  return safe(async () => {
    const items = await directus.request(
      readItems("artworks", {
        filter: { slug: { _eq: slug }, status: { _eq: "published" } },
        fields: [
          "*",
          {
            images: [{ directus_files_id: ["id", "title", "width", "height"] }]
          }
        ],
        limit: 1
      })
    );
    return items?.[0] || null;
  }, null);
}
async function getArchiveItems(category = null) {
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
            images: [{ directus_files_id: ["id", "title", "width", "height"] }]
          }
        ],
        limit: -1
      })
    );
  });
}
async function getArchiveItem(slug) {
  return safe(async () => {
    const items = await directus.request(
      readItems("archive_items", {
        filter: { slug: { _eq: slug }, status: { _eq: "published" } },
        fields: [
          "*",
          {
            images: [{ directus_files_id: ["id", "title", "width", "height"] }]
          }
        ],
        limit: 1
      })
    );
    return items?.[0] || null;
  }, null);
}
async function getEvents(year = null) {
  return safe(async () => {
    const filter = { status: { _eq: "published" } };
    if (year) filter.year = { _eq: year };
    return directus.request(
      readItems("events", {
        filter,
        sort: ["-date"],
        fields: ["*", { image: ["id", "title", "width", "height"] }],
        limit: -1
      })
    );
  });
}
async function getAbout() {
  return safe(async () => {
    return directus.request(
      readSingleton("about", {
        fields: [
          "*",
          { image1: ["id", "title"] },
          { image2: ["id", "title"] },
          { image3: ["id", "title"] },
          { image4: ["id", "title"] },
          { cv_file: ["id", "title", "filename_download"] }
        ]
      })
    );
  }, null);
}
async function getPage(slug) {
  return safe(async () => {
    const items = await directus.request(
      readItems("pages", {
        filter: { slug: { _eq: slug }, status: { _eq: "published" } },
        limit: 1
      })
    );
    return items?.[0] || null;
  }, null);
}
async function getNewsItems() {
  return safe(async () => {
    return directus.request(
      readItems("news_items", {
        filter: { status: { _eq: "published" } },
        sort: ["-date_published"],
        fields: [
          "*",
          {
            images: [{ directus_files_id: ["id", "title", "width", "height"] }]
          }
        ],
        limit: -1
      })
    );
  });
}
async function getNewsItem(slug) {
  return safe(async () => {
    const items = await directus.request(
      readItems("news_items", {
        filter: { slug: { _eq: slug }, status: { _eq: "published" } },
        fields: [
          "*",
          {
            images: [{ directus_files_id: ["id", "title", "width", "height"] }]
          }
        ],
        limit: 1
      })
    );
    return items?.[0] || null;
  }, null);
}
async function getHomepageSettings() {
  return safe(async () => {
    return directus.request(
      readSingleton("homepage_settings", {
        fields: [
          "*",
          {
            carousel_artworks: [
              "id",
              { directus_files_id: ["id", "title", "width", "height"] }
            ]
          }
        ]
      })
    );
  }, null);
}
export {
  getArchiveItems as a,
  assetUrl as b,
  getHomepageSettings as c,
  directus as d,
  getEvents as e,
  getNewsItems as f,
  getArtworks as g,
  getAbout as h,
  getArchiveItem as i,
  getPage as j,
  getNewsItem as k,
  getArtwork as l
};
