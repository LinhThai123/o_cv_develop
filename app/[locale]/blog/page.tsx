import { getTranslations } from "next-intl/server";
import { Frame } from "@/components/Frame";
import { PageHeading } from "@/components/PageHeading";
import { WorkCard } from "@/components/WorkCard";
import { prepareLocale } from "@/lib/locale";
import { getPublishedPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";

// Dữ liệu từ MongoDB: trang được tạo sẵn, tự làm mới mỗi giờ và ngay khi admin lưu bài.
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "pages" });
  return pageMeta(locale, "/blog", t("blogTitle"), t("blogLede"));
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const t = await getTranslations("pages");
  const posts = await getPublishedPosts(locale);

  return (
    <Frame>
      <PageHeading crumb={t("home")} eyebrow={t("blogEyebrow")} title={t("blogTitle")} lede={t("blogLede")} />
      {posts.length === 0 ? (
        <p className="mt-10 text-muted">{t("blogEmpty")}</p>
      ) : null}
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <WorkCard
              href={`/blog/${post.slug}`}
              cover={post.cover}
              kicker={post.date}
              title={post.title}
              summary={post.summary}
              tags={post.tags}
              action={t("openPost")}
            />
          </li>
        ))}
      </ul>
    </Frame>
  );
}
