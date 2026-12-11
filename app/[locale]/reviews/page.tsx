import { getTranslations } from "next-intl/server";
import { Frame } from "@/components/Frame";
import { PageHeading } from "@/components/PageHeading";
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
  return pageMeta(locale, "/reviews", t("reviewsTitle"), t("reviewsLede"));
}

export default async function ReviewsPage({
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
        eyebrow={t("reviewsEyebrow")}
        title={t("reviewsTitle")}
        lede={t("reviewsLede")}
      />
      <ul className="mt-10 grid gap-4">
        {content.reviews.map((review) => (
          <li key={review.name} className="rounded-3xl bg-stat px-5 py-6 text-stat-ink">
            <blockquote className="text-lg leading-8">“{review.quote}”</blockquote>
            <p className="mt-4 font-extrabold">{review.name}</p>
            <p className="text-sm">{review.role}</p>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
