import { f as getNewsItems } from "../../../chunks/directus.js";
async function load() {
  const items = await getNewsItems();
  return { items };
}
export {
  load
};
