import * as server from '../entries/pages/archive/_page.server.js';

export const index = 4;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/archive/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/archive/+page.server.js";
export const imports = ["_app/immutable/nodes/4.W3PJkqu3.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/DUlwYVz9.js","_app/immutable/chunks/Cxh86oBm.js","_app/immutable/chunks/BDAqEbDC.js","_app/immutable/chunks/DrQKQOKm.js","_app/immutable/chunks/Dx8ag8yq.js","_app/immutable/chunks/SOIkhfzE.js","_app/immutable/chunks/CwN-rFay.js","_app/immutable/chunks/DOCkB3QM.js","_app/immutable/chunks/DJy192lS.js","_app/immutable/chunks/CBPb1Dn2.js","_app/immutable/chunks/shv9sMq_.js","_app/immutable/chunks/BEVtzLTI.js","_app/immutable/chunks/1i_jGI80.js","_app/immutable/chunks/SoTFPx1W.js","_app/immutable/chunks/Cm5qRT_W.js","_app/immutable/chunks/DvVViOQg.js"];
export const stylesheets = ["_app/immutable/assets/ArchiveCard.ORLIsjWW.css","_app/immutable/assets/4.CEcWAKd6.css"];
export const fonts = [];
