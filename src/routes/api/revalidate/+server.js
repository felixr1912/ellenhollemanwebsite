import { timingSafeEqual } from "node:crypto";
import { json } from "@sveltejs/kit";
import { env } from "$env/dynamic/private";
import { purgeCache } from "@netlify/cache";

const encoder = new TextEncoder();

function isValidSecret(provided, expected) {
  if (!provided || !expected) return false;
  const a = encoder.encode(provided);
  const b = encoder.encode(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function extractSecret(request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
    return authHeader.slice(7).trim();
  }
  return request.headers.get("x-revalidate-secret")?.trim() || "";
}

/** @type {import('./$types').RequestHandler} */
export async function POST({ request, platform }) {
  const expectedSecret = env.REVALIDATE_SECRET;
  if (!expectedSecret) {
    return json(
      { error: "Revalidation is not configured" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }

  const providedSecret = extractSecret(request);
  if (!isValidSecret(providedSecret, expectedSecret)) {
    return json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    // Support both Functions v2 (ambient credentials) and v1 (per-invocation purge token).
    const token = platform?.context?.clientContext?.custom?.purge_api_token;
    await purgeCache(token ? { tags: ["cms"], token } : { tags: ["cms"] });
    return json(
      { revalidated: true, tags: ["cms"] },
      { status: 202, headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    console.error("[revalidate] Failed to purge Netlify cache:", err);
    return json(
      { error: "Cache purge failed" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
