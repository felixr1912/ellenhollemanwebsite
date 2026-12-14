import * as server from '../entries/pages/privacy-policy/_page.server.js';

export const index = 16;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/privacy-policy/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/privacy-policy/+page.server.js";
export const imports = ["_app/immutable/nodes/16.fpv8Cr6t.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/Cqv2XLLL.js","_app/immutable/chunks/nlsbj57s.js","_app/immutable/chunks/GKJvyYL5.js","_app/immutable/chunks/gPckv7Cs.js","_app/immutable/chunks/BQUTO8kp.js","_app/immutable/chunks/zG8VM5_G.js","_app/immutable/chunks/D82VBdne.js","_app/immutable/chunks/uDIr1DqS.js"];
export const stylesheets = ["_app/immutable/assets/16.CrWtEsgF.css"];
export const fonts = [];
