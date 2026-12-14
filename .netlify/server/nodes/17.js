import * as server from '../entries/pages/terms-and-conditions/_page.server.js';

export const index = 17;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/terms-and-conditions/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/terms-and-conditions/+page.server.js";
export const imports = ["_app/immutable/nodes/17.C1IOfr20.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/Cqv2XLLL.js","_app/immutable/chunks/nlsbj57s.js","_app/immutable/chunks/GKJvyYL5.js","_app/immutable/chunks/gPckv7Cs.js","_app/immutable/chunks/BQUTO8kp.js","_app/immutable/chunks/zG8VM5_G.js","_app/immutable/chunks/D82VBdne.js","_app/immutable/chunks/uDIr1DqS.js"];
export const stylesheets = ["_app/immutable/assets/17.7KBi8Svy.css"];
export const fonts = [];
