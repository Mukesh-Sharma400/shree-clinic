import type { MetadataRoute } from "next";
import { LANGS, pathFor, SITE_URL } from "@/lib/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  return LANGS.map((lang) => ({ url: new URL(pathFor(lang), SITE_URL).href }));
}
