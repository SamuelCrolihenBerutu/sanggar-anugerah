import type { MetadataRoute } from "next";
import { artworks } from "@/data/artworks";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date() },
    ...artworks.map((a) => ({ url: `${site.url}/karya/${a.slug}`, lastModified: new Date() })),
  ];
}
