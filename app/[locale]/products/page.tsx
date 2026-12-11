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
  return pageMeta(locale, "/products", t("productsTitle"), t("productsLede"));
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const t = await getTranslations("pages");
  const content = getContent(locale);

  return (
    <Frame>
      <PageHeading
        crumb={t("home")}
        eyebrow={t("productsEyebrow")}
        title={t("productsTitle")}
        lede={t("productsLede")}
      />
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {content.products.map((product) => (
          <li key={product.slug}>
            <WorkCard
              href={`/products/${product.slug}`}
              kicker={t("productsTitle")}
              title={product.title}
              summary={product.summary}
              status={product.status}
              tags={product.tags}
              action={t("openProduct")}
            />
          </li>
        ))}
      </ul>
    </Frame>
  );
}
