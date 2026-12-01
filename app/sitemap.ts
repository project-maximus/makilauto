import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { serviceHubs } from "@/content/services";

/** Pages that exist today. Extend as each page in the sitemap is built. */
const staticPaths = ["/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const servicePaths = serviceHubs.flatMap((hub) => [
    `/${hub.slug}`,
    ...hub.children.map((child) => `/${hub.slug}/${child.slug}`),
  ]);

  // Only the home page is live, so only the home page is listed.
  void servicePaths;

  return staticPaths.map((path) => ({
    url: new URL(path, site.url).toString(),
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
