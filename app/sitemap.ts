import type { MetadataRoute } from "next";
import { vehicles } from "@/data/vehicles";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/fleet", "/quote", "/contact"];
  const listings = vehicles.filter((v) => !v.isSample).map((v) => `/fleet/${v.slug}`);
  return [...pages, ...listings].map((path) => ({ url: `${siteUrl}${path}` }));
}
