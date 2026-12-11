import { LegalArticle } from "@/components/LegalArticle";
import { getContent } from "@/content";
import { prepareLocale } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const doc = getContent(locale).legal.privacy;
  return pageMeta(locale, "/privacy", doc.title, doc.paragraphs[0]);
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const doc = getContent(locale).legal.privacy;
  return <LegalArticle title={doc.title} paragraphs={doc.paragraphs} />;
}
