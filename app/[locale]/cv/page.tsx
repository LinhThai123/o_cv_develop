import { getTranslations } from "next-intl/server";
import { CvView } from "@/components/CvView";
import { Frame } from "@/components/Frame";
import { getContent } from "@/content";
import { prepareLocale } from "@/lib/locale";
import { getPublishedPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "nav" });
  const meta = await getTranslations({ locale, namespace: "meta" });
  return pageMeta(locale, "/cv", t("cv"), meta("description"));
}

export default async function CvPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const content = getContent(locale);
  const posts = await getPublishedPosts(locale);

  return (
    <Frame>
      <CvView cv={content.cv.general} posts={posts} />
    </Frame>
  );
}
