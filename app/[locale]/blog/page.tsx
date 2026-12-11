import { getTranslations } from "next-intl/server";
import { Frame } from "@/components/Frame";
import { PageHeading } from "@/components/PageHeading";
import { WorkCard } from "@/components/WorkCard";
import { getContent } from "@/content";
import { prepareLocale } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";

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
  const content = getContent(locale);

  return (
    <Frame>
      <PageHeading crumb={t("home")} eyebrow={t("blogEyebrow")} title={t("blogTitle")} lede={t("blogLede")} />
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {content.posts.map((post) => (
          <li key={post.slug}>
            <WorkCard
              href={`/blog/${post.slug}`}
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
