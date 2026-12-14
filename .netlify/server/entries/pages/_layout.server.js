import { b as getSiteSettings } from "../../chunks/directus.js";
const SOCIAL_LINKS = {
  social_instagram: "https://www.instagram.com/ELLEN_HOLLEMAN/",
  social_facebook: "https://www.facebook.com/p/Ellen-Holleman-61597109009122/",
  social_linkedin: "https://nl.linkedin.com/in/ellen-holleman-429599a"
};
async function load() {
  const siteSettings = await getSiteSettings();
  return {
    siteSettings: { ...siteSettings || {}, ...SOCIAL_LINKS },
    siteName: siteSettings?.site_title || "Ellen Holleman",
    pageTitles: {
      home: siteSettings?.page_title_home || "Visual Artist",
      portfolio: siteSettings?.page_title_portfolio || "Portfolio",
      archive: siteSettings?.page_title_archive || "Archive",
      news: siteSettings?.page_title_news || "News",
      calendar: siteSettings?.page_title_calendar || "Events & Exhibitions",
      about: siteSettings?.page_title_about || "About Ellen",
      contact: siteSettings?.page_title_contact || "Get in Touch",
      available: siteSettings?.page_title_available || "Available Works"
    }
  };
}
export {
  load
};
