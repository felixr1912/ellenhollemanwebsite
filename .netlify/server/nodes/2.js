import * as server from '../entries/pages/_page.server.js';

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/+page.server.js";
export const imports = ["_app/immutable/nodes/2.CKKyM7Y_.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/Cqv2XLLL.js","_app/immutable/chunks/nlsbj57s.js","_app/immutable/chunks/GKJvyYL5.js","_app/immutable/chunks/BQUTO8kp.js","_app/immutable/chunks/CsCFm56x.js","_app/immutable/chunks/zG8VM5_G.js","_app/immutable/chunks/D82VBdne.js","_app/immutable/chunks/CdIUklOL.js","_app/immutable/chunks/CwN-rFay.js","_app/immutable/chunks/7egb4D7V.js","_app/immutable/chunks/BFhUh3Mf.js","_app/immutable/chunks/BCGp3PUw.js","_app/immutable/chunks/9Ul3HB1c.js","_app/immutable/chunks/uDIr1DqS.js","_app/immutable/chunks/gPckv7Cs.js","_app/immutable/chunks/iOgx_OPa.js","_app/immutable/chunks/oJEVkPdT.js"];
export const stylesheets = ["_app/immutable/assets/Carousel.DpWPuqzB.css","_app/immutable/assets/2.jT6_ehaW.css"];
export const fonts = [];
