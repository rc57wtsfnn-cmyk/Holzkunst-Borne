import type { MetadataRoute } from "next";

const BASE = "https://holzkunst-borne.com";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  // Impressum & Datenschutz bewusst ausgelassen (noindex)
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/projekte`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/kontakt`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/schreiner-trier`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/treppenbau-trier-luxemburg`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/mammuttisch-eiche`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/parkett-schleifen-trier`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/moebel-nach-mass-trier`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];
}
