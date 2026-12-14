import * as server from '../entries/pages/copyright/_page.server.js';

export const index = 10;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/copyright/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/copyright/+page.server.js";
export const imports = ["_app/immutable/nodes/10.CMOxAGVl.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/DUlwYVz9.js","_app/immutable/chunks/Cxh86oBm.js","_app/immutable/chunks/BDAqEbDC.js","_app/immutable/chunks/CBPb1Dn2.js","_app/immutable/chunks/Dx8ag8yq.js","_app/immutable/chunks/shv9sMq_.js","_app/immutable/chunks/BEVtzLTI.js","_app/immutable/chunks/1i_jGI80.js"];
export const stylesheets = ["_app/immutable/assets/10.D0E6CofQ.css"];
export const fonts = [];
