import * as server from '../entries/pages/portfolio/_category_/_slug_/_page.server.js';

export const index = 15;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/portfolio/_category_/_slug_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/portfolio/[category]/[slug]/+page.server.js";
export const imports = ["_app/immutable/nodes/15.ChdzfLOo.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/BbFZf4Ht.js","_app/immutable/chunks/DN7sE72s.js","_app/immutable/chunks/B3NmHdRd.js","_app/immutable/chunks/kVSC7BWM.js","_app/immutable/chunks/Dzc1-LP6.js","_app/immutable/chunks/MC6Y9bR0.js","_app/immutable/chunks/CPDWeA-l.js","_app/immutable/chunks/De9_qpkS.js","_app/immutable/chunks/kIpJXo6t.js","_app/immutable/chunks/DCJrYrD0.js","_app/immutable/chunks/CwN-rFay.js","_app/immutable/chunks/BKDUFb85.js","_app/immutable/chunks/CqGhCjvj.js","_app/immutable/chunks/oJEVkPdT.js","_app/immutable/chunks/MxBF2TlS.js","_app/immutable/chunks/CoJsRdkW.js"];
export const stylesheets = ["_app/immutable/assets/NewsletterModal.AZI4YFVj.css","_app/immutable/assets/15.teV8caA6.css"];
export const fonts = [];
