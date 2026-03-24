import { getNewsItem } from "$lib/directus";
import { error } from "@sveltejs/kit";

export async function load({ params }) {
  const item = await getNewsItem(params.slug);
  if (!item) throw error(404, "Post not found");
  return { item };
}
