import { getTranslations } from "next-intl/server";
import { CvView } from "@/components/CvView";
import { Frame } from "@/components/Frame";
import { getContent } from "@/content";
import { prepareLocale } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";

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

  return (
    <Frame>
      <CvView cv={content.cv.general} posts={content.posts} />
    </Frame>
  );
}
