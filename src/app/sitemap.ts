import type { MetadataRoute } from "next";

import {
  SITE_CONFIG,
  PUBLIC_PAGES,
} from "@/lib/siteConfig";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PAGES.map((path) => ({
    url: new URL(path, SITE_CONFIG.url).href,
  }));
}