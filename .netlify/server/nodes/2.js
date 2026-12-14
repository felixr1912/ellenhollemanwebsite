import * as server from '../entries/pages/_page.server.js';

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/+page.server.js";
export const imports = ["_app/immutable/nodes/2.BxNauj3G.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/B88aGH3Z.js","_app/immutable/chunks/CM0AY-_d.js","_app/immutable/chunks/C8joESJC.js","_app/immutable/chunks/HURU7BG3.js","_app/immutable/chunks/DqoD7DRZ.js","_app/immutable/chunks/D_M8QS7z.js","_app/immutable/chunks/DgApykol.js","_app/immutable/chunks/DsTixl0E.js","_app/immutable/chunks/CwN-rFay.js","_app/immutable/chunks/C3Hg9xum.js","_app/immutable/chunks/-x61DvJt.js","_app/immutable/chunks/DgUcYVAz.js","_app/immutable/chunks/BdKA6DCb.js","_app/immutable/chunks/D3pX2ssr.js","_app/immutable/chunks/COlTBtO7.js","_app/immutable/chunks/Cm5qRT_W.js","_app/immutable/chunks/DvVViOQg.js"];
export const stylesheets = ["_app/immutable/assets/Carousel.DpWPuqzB.css","_app/immutable/assets/2.jT6_ehaW.css"];
export const fonts = [];
