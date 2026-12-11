import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { CoverImage } from "@/components/CoverImage";
import { Frame } from "@/components/Frame";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { prepareLocale } from "@/lib/locale";
import { getPublishedPost, getPublishedPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;

// Bài mới tạo sau khi build vẫn mở được (dynamicParams mặc định là true) và được cache sau lần đầu.
export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const posts = await getPublishedPosts(params.locale as Locale);
  return posts.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = prepareLocale(raw);
  const post = await getPublishedPost(locale, slug);
  if (!post) return {};
  return pageMeta(locale, `/blog/${slug}`, post.title, post.summary, post.cover);
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = prepareLocale(raw);
  const t = await getTranslations("pages");
  const post = await getPublishedPost(locale, slug);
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
      {post.cover ? (
        <CoverImage
          src={post.cover}
          sizes="(min-width: 768px) 672px, 100vw"
          preload
          className="mt-6 rounded-3xl border border-line"
        />
      ) : null}
      <p className="mt-6 text-sm font-bold text-muted">{published}</p>
      <h1 className="mt-2 text-5xl font-extrabold tracking-tight">{post.title}</h1>
      <p className="mt-4 text-lg leading-8 text-muted">{post.summary}</p>
      <div className="mt-6 space-y-4 leading-8">
        {post.body.map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
    </Frame>
  );
}
