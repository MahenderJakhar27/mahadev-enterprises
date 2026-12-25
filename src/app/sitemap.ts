import type { MetadataRoute } from "next";
import { business, navigation } from "@/config/business";

export default function sitemap(): MetadataRoute.Sitemap {
  return navigation.map(({ href }) => ({
    url: `${business.siteUrl}${href === "/" ? "" : href}`,
  }));
}
