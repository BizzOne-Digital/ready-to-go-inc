import type { Metadata } from "next";
import { business } from "@/data/business";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/+$/, "");

interface PageMeta {
  title: string;
  description: string;
  path: string;
  index?: boolean;
}

export function pageMetadata({ title, description, path, index = true }: PageMeta): Metadata {
  const image = { url: "/images/og.jpg", width: 1200, height: 630, alt: `${business.name}, ${business.tagline}` };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: index ? undefined : { index: false, follow: true },
    openGraph: { type: "website", locale: "en_US", siteName: business.name, title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
