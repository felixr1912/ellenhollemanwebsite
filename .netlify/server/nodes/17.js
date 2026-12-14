import * as server from '../entries/pages/terms-and-conditions/_page.server.js';

export const index = 17;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/terms-and-conditions/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/terms-and-conditions/+page.server.js";
export const imports = ["_app/immutable/nodes/17.vsf-GtNg.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/CL_nOkFn.js","_app/immutable/chunks/DID6uaF-.js","_app/immutable/chunks/DK7VKRnt.js","_app/immutable/chunks/CnYXMFLY.js","_app/immutable/chunks/C2k9wojG.js","_app/immutable/chunks/MI9jTXNh.js","_app/immutable/chunks/Czppis6V.js","_app/immutable/chunks/Dp_zEGkT.js"];
export const stylesheets = ["_app/immutable/assets/17.7KBi8Svy.css"];
export const fonts = [];
