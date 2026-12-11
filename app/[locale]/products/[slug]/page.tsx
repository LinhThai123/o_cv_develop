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
  return getContent(params.locale as Locale).products.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = prepareLocale(raw);
  const product = getContent(locale).products.find((item) => item.slug === slug);
  if (!product) return {};
  return pageMeta(locale, `/products/${slug}`, product.title, product.summary);
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = prepareLocale(raw);
  const t = await getTranslations("pages");
  const product = getContent(locale).products.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <Frame>
      <article className="max-w-2xl">
        <Link href="/products" className="font-bold text-primary">
          {t("back")}
        </Link>
        {product.status ? (
          <p className="mt-6 text-sm text-muted">
            {t("productsTitle")} · {product.status}
          </p>
        ) : null}
        <h1 className="mt-3 text-5xl font-extrabold tracking-tight">{product.title}</h1>
        <p className="mt-4 text-lg leading-8 text-muted">{product.summary}</p>
        {product.tags.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-2.5 py-1 text-sm">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-6 space-y-4 leading-8">
          {product.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </Frame>
  );
}
