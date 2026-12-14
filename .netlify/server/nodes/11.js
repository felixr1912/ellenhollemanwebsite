import * as server from '../entries/pages/news/_page.server.js';

export const index = 11;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/news/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/news/+page.server.js";
export const imports = ["_app/immutable/nodes/11.Cx8OH5ZI.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/CL_nOkFn.js","_app/immutable/chunks/DID6uaF-.js","_app/immutable/chunks/DK7VKRnt.js","_app/immutable/chunks/Bo4DtQ8m.js","_app/immutable/chunks/C2k9wojG.js","_app/immutable/chunks/MI9jTXNh.js","_app/immutable/chunks/Czppis6V.js","_app/immutable/chunks/CnYXMFLY.js","_app/immutable/chunks/Dp_zEGkT.js","_app/immutable/chunks/iOgx_OPa.js","_app/immutable/chunks/oJEVkPdT.js"];
export const stylesheets = ["_app/immutable/assets/11.DQx915Xx.css"];
export const fonts = [];
