import * as universal from '../entries/pages/_layout.js';
import * as server from '../entries/pages/_layout.server.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.js";
export { server };
export const server_id = "src/routes/+layout.server.js";
export const imports = ["_app/immutable/nodes/0.CmGe_xQ-.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/BbFZf4Ht.js","_app/immutable/chunks/DN7sE72s.js","_app/immutable/chunks/B3NmHdRd.js","_app/immutable/chunks/kVSC7BWM.js","_app/immutable/chunks/MC6Y9bR0.js","_app/immutable/chunks/CPDWeA-l.js","_app/immutable/chunks/De9_qpkS.js","_app/immutable/chunks/MxBF2TlS.js","_app/immutable/chunks/CwN-rFay.js","_app/immutable/chunks/DCJrYrD0.js","_app/immutable/chunks/oJEVkPdT.js"];
export const stylesheets = ["_app/immutable/assets/0.Bg5xov9A.css"];
export const fonts = [];
