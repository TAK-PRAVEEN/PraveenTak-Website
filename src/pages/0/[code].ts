/**
 * GET /0/<code> — printed sticker QR codes.
 *
 * The QR holds only this short address, so the destination can change without
 * reprinting: edit "Sticker links" in /keystatic (src/content/stickers.json).
 * An unknown number opens the home page, so a sticker never shows an error.
 */
import type { APIRoute } from "astro";
import { getEntry } from "astro:content";

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const links = (await getEntry("stickers", "main"))?.data.links ?? [];
  const to = links.find((l) => l.code === params.code)?.to ?? "https://praveentak.dev/";
  return new Response(null, { status: 302, headers: { location: to, "cache-control": "no-store", "x-robots-tag": "noindex" } });
};
