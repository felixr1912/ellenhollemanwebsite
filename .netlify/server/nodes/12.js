import * as server from '../entries/pages/news/_slug_/_page.server.js';

export const index = 12;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/news/_slug_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/news/[slug]/+page.server.js";
export const imports = ["_app/immutable/nodes/12.ClRlJhTa.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/CL_nOkFn.js","_app/immutable/chunks/DID6uaF-.js","_app/immutable/chunks/DK7VKRnt.js","_app/immutable/chunks/CnYXMFLY.js","_app/immutable/chunks/C2k9wojG.js","_app/immutable/chunks/MI9jTXNh.js","_app/immutable/chunks/Czppis6V.js","_app/immutable/chunks/Dp_zEGkT.js","_app/immutable/chunks/DmB8ZX9e.js","_app/immutable/chunks/Bo4DtQ8m.js","_app/immutable/chunks/wFzJpS3D.js","_app/immutable/chunks/CwN-rFay.js","_app/immutable/chunks/_TvDSf9a.js","_app/immutable/chunks/Bkie2MDX.js","_app/immutable/chunks/oJEVkPdT.js","_app/immutable/chunks/iOgx_OPa.js"];
export const stylesheets = ["_app/immutable/assets/Carousel.DpWPuqzB.css","_app/immutable/assets/NewsletterStrip.w7bXQy-5.css","_app/immutable/assets/12.CQOFr2Wd.css"];
export const fonts = [];
