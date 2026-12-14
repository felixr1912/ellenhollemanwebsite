import * as server from '../entries/pages/news/_page.server.js';

export const index = 11;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/news/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/news/+page.server.js";
export const imports = ["_app/immutable/nodes/11.jTWS5Vic.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/Cqv2XLLL.js","_app/immutable/chunks/nlsbj57s.js","_app/immutable/chunks/GKJvyYL5.js","_app/immutable/chunks/BCGp3PUw.js","_app/immutable/chunks/BQUTO8kp.js","_app/immutable/chunks/zG8VM5_G.js","_app/immutable/chunks/D82VBdne.js","_app/immutable/chunks/gPckv7Cs.js","_app/immutable/chunks/uDIr1DqS.js","_app/immutable/chunks/iOgx_OPa.js","_app/immutable/chunks/oJEVkPdT.js"];
export const stylesheets = ["_app/immutable/assets/11.DQx915Xx.css"];
export const fonts = [];
