import * as server from '../entries/pages/privacy-policy/_page.server.js';

export const index = 16;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/privacy-policy/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/privacy-policy/+page.server.js";
export const imports = ["_app/immutable/nodes/16.BA7fyacW.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/B88aGH3Z.js","_app/immutable/chunks/CM0AY-_d.js","_app/immutable/chunks/C8joESJC.js","_app/immutable/chunks/COlTBtO7.js","_app/immutable/chunks/HURU7BG3.js","_app/immutable/chunks/D_M8QS7z.js","_app/immutable/chunks/DgApykol.js","_app/immutable/chunks/D3pX2ssr.js"];
export const stylesheets = ["_app/immutable/assets/16.CrWtEsgF.css"];
export const fonts = [];
