import directus from "$lib/directus";
import { readSingleton } from "@directus/sdk";

const SOCIAL_LINKS = {
  social_instagram: "https://www.instagram.com/ELLEN_HOLLEMAN/",
  social_facebook: "https://www.facebook.com/p/Ellen-Holleman-61597109009122/",
  social_linkedin: "https://nl.linkedin.com/in/ellen-holleman-429599a",
};

function buildLayoutData(siteSettings) {
  return {
    siteSettings: { ...(siteSettings || {}), ...SOCIAL_LINKS },
    siteName: siteSettings?.site_title || "Ellen Holleman",
    pageTitles: {
      home: siteSettings?.page_title_home || "Visual Artist",
      portfolio: siteSettings?.page_title_portfolio || "Portfolio",
      archive: siteSettings?.page_title_archive || "Archive",
      news: siteSettings?.page_title_news || "News",
      calendar: siteSettings?.page_title_calendar || "Events & Exhibitions",
      about: siteSettings?.page_title_about || "About Ellen",
      contact: siteSettings?.page_title_contact || "Get in Touch",
      available: siteSettings?.page_title_available || "Available Works",
    },
  };
}

export async function load({ route, locals }) {
  // Never wake Directus for unmatched 404 routes (e.g. old WP paths or crawler probes).
  if (!route.id) {
    return buildLayoutData(null);
  }

  let siteSettings = null;
  try {
    siteSettings = await directus.request(readSingleton("site_settings"));
  } catch (err) {
    const msg = err?.errors?.[0]?.message || err?.message || String(err);
    console.warn("[Directus] Failed to load site_settings:", msg);
    locals.directusError = true;
  }

  return buildLayoutData(siteSettings);
}
