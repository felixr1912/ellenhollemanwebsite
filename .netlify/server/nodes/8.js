import * as server from '../entries/pages/calendar/_page.server.js';

export const index = 8;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/calendar/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/calendar/+page.server.js";
export const imports = ["_app/immutable/nodes/8.BWzdIc1B.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/CL_nOkFn.js","_app/immutable/chunks/DID6uaF-.js","_app/immutable/chunks/DK7VKRnt.js","_app/immutable/chunks/Bo4DtQ8m.js","_app/immutable/chunks/C2k9wojG.js","_app/immutable/chunks/wFzJpS3D.js","_app/immutable/chunks/CwN-rFay.js","_app/immutable/chunks/CnYXMFLY.js","_app/immutable/chunks/MI9jTXNh.js","_app/immutable/chunks/Czppis6V.js","_app/immutable/chunks/Dp_zEGkT.js","_app/immutable/chunks/1XTuww5v.js","_app/immutable/chunks/B1QGDqM-.js","_app/immutable/chunks/iOgx_OPa.js","_app/immutable/chunks/oJEVkPdT.js","_app/immutable/chunks/Bkie2MDX.js"];
export const stylesheets = ["_app/immutable/assets/NewsletterStrip.w7bXQy-5.css","_app/immutable/assets/8.Dxoyn6ET.css"];
export const fonts = [];
