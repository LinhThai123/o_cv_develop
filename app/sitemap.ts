import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/seo";
import { content as vi } from "@/content/vi";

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

export default function sitemap(): MetadataRoute.Sitemap {
  const details = [
    ...vi.projects.map((item) => `/projects/${item.slug}`),
    ...vi.products.map((item) => `/products/${item.slug}`),
    ...vi.posts.map((item) => `/blog/${item.slug}`),
  ];
  const paths = [
    ...staticPaths,
    ...(vi.reviews.length > 0 ? ["/reviews"] : []),
    ...details,
  ];

  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: new URL(`/${locale}${path}`, siteUrl).toString(),
      alternates: {
        languages: {
          vi: new URL(`/vi${path}`, siteUrl).toString(),
          en: new URL(`/en${path}`, siteUrl).toString(),
        },
      },
    })),
  );
}
