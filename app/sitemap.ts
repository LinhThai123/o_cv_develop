import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getPublishedDocs } from "@/lib/posts";
import { siteUrl } from "@/lib/seo";
import { content as vi } from "@/content/vi";

// Bài viết lấy từ MongoDB: sitemap tự làm mới mỗi giờ và ngay khi admin lưu bài.
export const revalidate = 3600;

const staticPaths = [
  "",
  "/cv",
  "/projects",
  "/products",
  "/services",
  "/blog",
  "/contact",
  "/privacy",
  "/terms",
  "/refund",
  "/seller",
];

type Entry = { path: string; locales: readonly string[] };

const url = (locale: string, path: string) => new URL(`/${locale}${path}`, siteUrl).toString();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const all = routing.locales;
  const entries: Entry[] = [
    ...staticPaths.map((path) => ({ path, locales: all })),
    ...(vi.reviews.length > 0 ? [{ path: "/reviews", locales: all }] : []),
    ...vi.projects.map((item) => ({ path: `/projects/${item.slug}`, locales: all })),
    ...vi.products.map((item) => ({ path: `/products/${item.slug}`, locales: all })),
  ];

  for (const post of await getPublishedDocs()) {
    const locales = post.en?.title ? all : (["vi"] as const);
    entries.push({ path: `/blog/${post.slug}`, locales });
  }

  return entries.flatMap(({ path, locales }) =>
    locales.map((locale) => ({
      url: url(locale, path),
      alternates: {
        languages: Object.fromEntries(locales.map((code) => [code, url(code, path)])),
      },
    })),
  );
}
