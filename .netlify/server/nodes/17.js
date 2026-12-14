import * as server from '../entries/pages/terms-and-conditions/_page.server.js';

export const index = 17;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/terms-and-conditions/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/terms-and-conditions/+page.server.js";
export const imports = ["_app/immutable/nodes/17.jmJzCbVC.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/DUlwYVz9.js","_app/immutable/chunks/Cxh86oBm.js","_app/immutable/chunks/BDAqEbDC.js","_app/immutable/chunks/2dKB52zq.js","_app/immutable/chunks/Dx8ag8yq.js","_app/immutable/chunks/Dg2kifrw.js","_app/immutable/chunks/BF9e2f9M.js","_app/immutable/chunks/1i_jGI80.js"];
export const stylesheets = ["_app/immutable/assets/17.7KBi8Svy.css"];
export const fonts = [];
