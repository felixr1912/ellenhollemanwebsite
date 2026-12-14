import * as server from '../entries/pages/news/_slug_/_page.server.js';

export const index = 12;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/news/_slug_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/news/[slug]/+page.server.js";
export const imports = ["_app/immutable/nodes/12.DrNf73kZ.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/Cqv2XLLL.js","_app/immutable/chunks/nlsbj57s.js","_app/immutable/chunks/GKJvyYL5.js","_app/immutable/chunks/gPckv7Cs.js","_app/immutable/chunks/BQUTO8kp.js","_app/immutable/chunks/zG8VM5_G.js","_app/immutable/chunks/D82VBdne.js","_app/immutable/chunks/uDIr1DqS.js","_app/immutable/chunks/BFhUh3Mf.js","_app/immutable/chunks/BCGp3PUw.js","_app/immutable/chunks/CdIUklOL.js","_app/immutable/chunks/CwN-rFay.js","_app/immutable/chunks/9Ul3HB1c.js","_app/immutable/chunks/ClVAqDfr.js","_app/immutable/chunks/oJEVkPdT.js","_app/immutable/chunks/iOgx_OPa.js"];
export const stylesheets = ["_app/immutable/assets/Carousel.DpWPuqzB.css","_app/immutable/assets/NewsletterStrip.w7bXQy-5.css","_app/immutable/assets/12.CQOFr2Wd.css"];
export const fonts = [];
