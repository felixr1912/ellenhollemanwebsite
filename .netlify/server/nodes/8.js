import * as server from '../entries/pages/calendar/_page.server.js';

export const index = 8;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/calendar/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/calendar/+page.server.js";
export const imports = ["_app/immutable/nodes/8.HqZCY2r5.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/Cqv2XLLL.js","_app/immutable/chunks/nlsbj57s.js","_app/immutable/chunks/GKJvyYL5.js","_app/immutable/chunks/BCGp3PUw.js","_app/immutable/chunks/BQUTO8kp.js","_app/immutable/chunks/CdIUklOL.js","_app/immutable/chunks/CwN-rFay.js","_app/immutable/chunks/gPckv7Cs.js","_app/immutable/chunks/zG8VM5_G.js","_app/immutable/chunks/D82VBdne.js","_app/immutable/chunks/uDIr1DqS.js","_app/immutable/chunks/CsCFm56x.js","_app/immutable/chunks/7egb4D7V.js","_app/immutable/chunks/iOgx_OPa.js","_app/immutable/chunks/oJEVkPdT.js","_app/immutable/chunks/ClVAqDfr.js"];
export const stylesheets = ["_app/immutable/assets/NewsletterStrip.w7bXQy-5.css","_app/immutable/assets/8.Dxoyn6ET.css"];
export const fonts = [];
