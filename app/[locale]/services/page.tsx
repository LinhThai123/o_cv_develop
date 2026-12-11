import { getTranslations } from "next-intl/server";
import { Frame } from "@/components/Frame";
import { PageHeading } from "@/components/PageHeading";
import { ServiceCard } from "@/components/ServiceCard";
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
  return pageMeta(locale, "/services", t("servicesTitle"), t("servicesLede"));
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const t = await getTranslations("pages");
  const home = await getTranslations("home");
  const content = getContent(locale);

  return (
    <Frame>
      <PageHeading
        crumb={t("home")}
        eyebrow={t("servicesEyebrow")}
        title={t("servicesTitle")}
        lede={t("servicesLede")}
      />
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {content.services.map((service) => (
          <li key={service.title}>
            <ServiceCard
              title={service.title}
              summary={service.summary}
              points={service.points}
              action={home("discuss")}
            />
          </li>
        ))}
      </ul>
    </Frame>
  );
}
