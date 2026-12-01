import type { Metadata } from "next";
import { site } from "./site";

/**
 * One unique title (50–60 characters) and description (150–160) per page.
 * `npm run check:seo` fails the build if any entry falls outside those ranges.
 */
export const pageSeo = {
  home: {
    title: "Makil Auto | Body, mechanical and camera calibration",
    description:
      "Collision repair, mechanical work and ADAS camera calibration in one shop at Markham and Finch, Scarborough. Call 416 618 5963 or send photos for an estimate.",
    path: "/",
  },
} as const;

export type PageKey = keyof typeof pageSeo;

export function buildMetadata(key: PageKey): Metadata {
  const page = pageSeo[key];
  const url = new URL(page.path, site.url).toString();

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: page.title,
      description: page.description,
      url,
      locale: "en_CA",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}
