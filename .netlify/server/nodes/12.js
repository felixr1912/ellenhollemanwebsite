import * as server from '../entries/pages/news/_slug_/_page.server.js';

export const index = 12;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/news/_slug_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/news/[slug]/+page.server.js";
export const imports = ["_app/immutable/nodes/12.B_bfqyUc.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/DUlwYVz9.js","_app/immutable/chunks/Cxh86oBm.js","_app/immutable/chunks/BDAqEbDC.js","_app/immutable/chunks/2dKB52zq.js","_app/immutable/chunks/Dx8ag8yq.js","_app/immutable/chunks/Dg2kifrw.js","_app/immutable/chunks/BF9e2f9M.js","_app/immutable/chunks/1i_jGI80.js","_app/immutable/chunks/D3n3w9hq.js","_app/immutable/chunks/DrQKQOKm.js","_app/immutable/chunks/SOIkhfzE.js","_app/immutable/chunks/CwN-rFay.js","_app/immutable/chunks/Cpwyt3yj.js","_app/immutable/chunks/Cm5qRT_W.js","_app/immutable/chunks/DvVViOQg.js"];
export const stylesheets = ["_app/immutable/assets/Carousel.DpWPuqzB.css","_app/immutable/assets/12.CQOFr2Wd.css"];
export const fonts = [];
