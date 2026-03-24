import { getNewsItems } from "$lib/directus";

export async function load() {
  const items = await getNewsItems();
  return { items };
}
