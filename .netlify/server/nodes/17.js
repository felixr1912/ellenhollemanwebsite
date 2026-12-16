import * as server from '../entries/pages/terms-and-conditions/_page.server.js';

export const index = 17;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/terms-and-conditions/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/terms-and-conditions/+page.server.js";
export const imports = ["_app/immutable/nodes/17.-9qA_MnZ.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/BbFZf4Ht.js","_app/immutable/chunks/DN7sE72s.js","_app/immutable/chunks/B3NmHdRd.js","_app/immutable/chunks/Dzc1-LP6.js","_app/immutable/chunks/MC6Y9bR0.js","_app/immutable/chunks/CPDWeA-l.js","_app/immutable/chunks/De9_qpkS.js","_app/immutable/chunks/kIpJXo6t.js"];
export const stylesheets = ["_app/immutable/assets/17.7KBi8Svy.css"];
export const fonts = [];
