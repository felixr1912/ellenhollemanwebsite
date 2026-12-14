import * as server from '../entries/pages/portfolio/_category_/_slug_/_page.server.js';

export const index = 15;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/portfolio/_category_/_slug_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/portfolio/[category]/[slug]/+page.server.js";
export const imports = ["_app/immutable/nodes/15.wNBHpwY6.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/CL_nOkFn.js","_app/immutable/chunks/DID6uaF-.js","_app/immutable/chunks/DK7VKRnt.js","_app/immutable/chunks/Bo4DtQ8m.js","_app/immutable/chunks/CnYXMFLY.js","_app/immutable/chunks/C2k9wojG.js","_app/immutable/chunks/MI9jTXNh.js","_app/immutable/chunks/Czppis6V.js","_app/immutable/chunks/Dp_zEGkT.js","_app/immutable/chunks/B1QGDqM-.js","_app/immutable/chunks/CwN-rFay.js","_app/immutable/chunks/_TvDSf9a.js","_app/immutable/chunks/hw6Msqv0.js","_app/immutable/chunks/oJEVkPdT.js","_app/immutable/chunks/wFzJpS3D.js","_app/immutable/chunks/iOgx_OPa.js"];
export const stylesheets = ["_app/immutable/assets/NewsletterModal.AZI4YFVj.css","_app/immutable/assets/15.teV8caA6.css"];
export const fonts = [];
