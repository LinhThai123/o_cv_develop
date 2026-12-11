import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Frame } from "@/components/Frame";
import { getContent } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { prepareLocale } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  return getContent(params.locale as Locale).posts.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = prepareLocale(raw);
  const post = getContent(locale).posts.find((item) => item.slug === slug);
  if (!post) return {};
  return pageMeta(locale, `/blog/${slug}`, post.title, post.summary);
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = prepareLocale(raw);
  const t = await getTranslations("pages");
  const post = getContent(locale).posts.find((item) => item.slug === slug);
  if (!post) notFound();
  const published = new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(
    new Date(post.date),
  );

  return (
    <Frame>
    <article className="max-w-2xl">
      <Link href="/blog" className="font-bold text-primary">
        {t("back")}
      </Link>
      <p className="mt-6 text-sm font-bold text-muted">{published}</p>
      <h1 className="mt-2 text-5xl font-extrabold tracking-tight">{post.title}</h1>
      <p className="mt-4 text-lg leading-8 text-muted">{post.summary}</p>
      <div className="mt-6 space-y-4 leading-8">
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
    </Frame>
  );
}
