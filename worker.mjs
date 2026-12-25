// Cloudflare Workers entry point for the existing static Next.js website.
// Keep using the same contact handler as the Pages deployment.
import { onRequestPost } from "./functions/api/kontakt.ts";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/kontakt" || pathname === "/api/kontakt/") {
      if (request.method !== "POST") {
        return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
      }
      if (!env.BREVO_API_KEY) {
        return Response.redirect(new URL("/kontakt?sent=error", request.url), 303);
      }
      try {
        return await onRequestPost({ request, env });
      } catch {
        return Response.redirect(new URL("/kontakt?sent=error", request.url), 303);
      }
    }
    return env.ASSETS.fetch(request);
  },
};
