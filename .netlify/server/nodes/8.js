import * as server from '../entries/pages/calendar/_page.server.js';

export const index = 8;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/calendar/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/calendar/+page.server.js";
export const imports = ["_app/immutable/nodes/8.CVpKZ3xP.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/DUlwYVz9.js","_app/immutable/chunks/Cxh86oBm.js","_app/immutable/chunks/BDAqEbDC.js","_app/immutable/chunks/DrQKQOKm.js","_app/immutable/chunks/Dx8ag8yq.js","_app/immutable/chunks/SOIkhfzE.js","_app/immutable/chunks/CwN-rFay.js","_app/immutable/chunks/CBPb1Dn2.js","_app/immutable/chunks/shv9sMq_.js","_app/immutable/chunks/BEVtzLTI.js","_app/immutable/chunks/1i_jGI80.js","_app/immutable/chunks/SoTFPx1W.js","_app/immutable/chunks/Cm5qRT_W.js","_app/immutable/chunks/DvVViOQg.js"];
export const stylesheets = ["_app/immutable/assets/8.D_hIMwBG.css"];
export const fonts = [];
