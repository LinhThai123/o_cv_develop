import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

export function pageMeta(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  image?: string | null,
): Metadata {
  const suffix = path === "/" ? "" : path;
  const href = (code: Locale) => new URL(`/${code}${suffix}`, siteUrl).toString();

  return {
    title,
    description,
    alternates: {
      canonical: href(locale),
      languages: {
        vi: href("vi"),
        en: href("en"),
        "x-default": href("vi"),
      },
    },
    openGraph: {
      title,
      description,
      url: href(locale),
      type: "website",
      locale: locale === "vi" ? "vi_VN" : "en_US",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    ...(image ? { twitter: { card: "summary_large_image", images: [image] } } : {}),
  };
}
