import { cache } from "react";
import type { Locale } from "@/i18n/routing";
import type { Article } from "@/content/types";
import { getPostsCollection, type PostDoc } from "@/lib/mongodb";

function toArticle(doc: PostDoc, locale: Locale): Article | null {
  const text = locale === "en" ? doc.en : doc.vi;
  if (!text || !text.title) return null;
  return {
    slug: doc.slug,
    cover: doc.cover ?? null,
    title: text.title,
    summary: text.summary,
    date: doc.date,
    tags: doc.tags,
    body: text.body,
  };
}

/**
 * Tất cả bài đã xuất bản, mới nhất trước. Lỗi DB (vd. lúc build không kết nối được)
 * trả về [] để site không sập; trang tự làm mới sau mỗi giờ hoặc khi admin lưu bài.
 */
export const getPublishedDocs = cache(async (): Promise<PostDoc[]> => {
  try {
    const posts = await getPostsCollection();
    if (!posts) return [];
    return await posts.find({ published: true }).sort({ date: -1, createdAt: -1 }).toArray();
  } catch (error) {
    console.error("[posts] MongoDB read failed:", error);
    return [];
  }
});

export async function getPublishedPosts(locale: Locale): Promise<Article[]> {
  const docs = await getPublishedDocs();
  return docs.map((doc) => toArticle(doc, locale)).filter((item) => item !== null);
}

export async function getPublishedPost(locale: Locale, slug: string): Promise<Article | null> {
  const docs = await getPublishedDocs();
  const doc = docs.find((item) => item.slug === slug);
  return doc ? toArticle(doc, locale) : null;
}
