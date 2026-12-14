import * as server from '../entries/pages/copyright/_page.server.js';

export const index = 10;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/copyright/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/copyright/+page.server.js";
export const imports = ["_app/immutable/nodes/10.GERxdFot.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/CL_nOkFn.js","_app/immutable/chunks/DID6uaF-.js","_app/immutable/chunks/DK7VKRnt.js","_app/immutable/chunks/CnYXMFLY.js","_app/immutable/chunks/C2k9wojG.js","_app/immutable/chunks/MI9jTXNh.js","_app/immutable/chunks/Czppis6V.js","_app/immutable/chunks/Dp_zEGkT.js"];
export const stylesheets = ["_app/immutable/assets/10.D0E6CofQ.css"];
export const fonts = [];
