import type { Metadata } from "next";
import { business } from "@/config/business";

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const fullTitle = title.includes(business.name)
    ? title
    : `${title} | ${business.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: business.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/opengraph-image.jpg"] },
  };
}
