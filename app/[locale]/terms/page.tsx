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
  const doc = getContent(locale).legal.terms;
  return pageMeta(locale, "/terms", doc.title, doc.paragraphs[0]);
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const doc = getContent(locale).legal.terms;
  return <LegalArticle title={doc.title} paragraphs={doc.paragraphs} />;
}
