import { k as getNewsItem } from "../../../../chunks/directus.js";
import { error } from "@sveltejs/kit";
async function load({ params }) {
  const item = await getNewsItem(params.slug);
  if (!item) throw error(404, "Post not found");
  return { item };
}
export {
  load
};
