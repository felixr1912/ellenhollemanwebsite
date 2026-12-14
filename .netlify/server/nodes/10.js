import * as server from '../entries/pages/copyright/_page.server.js';

export const index = 10;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/copyright/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/copyright/+page.server.js";
export const imports = ["_app/immutable/nodes/10.ToH6-Xnt.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/B88aGH3Z.js","_app/immutable/chunks/CM0AY-_d.js","_app/immutable/chunks/C8joESJC.js","_app/immutable/chunks/COlTBtO7.js","_app/immutable/chunks/HURU7BG3.js","_app/immutable/chunks/D_M8QS7z.js","_app/immutable/chunks/DgApykol.js","_app/immutable/chunks/D3pX2ssr.js"];
export const stylesheets = ["_app/immutable/assets/10.D0E6CofQ.css"];
export const fonts = [];
