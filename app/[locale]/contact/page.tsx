import { getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/ContactForm";
import { Frame } from "@/components/Frame";
import { PageHeading } from "@/components/PageHeading";
import { profile } from "@/content/profile";
import { prepareLocale } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = prepareLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "pages" });
  return pageMeta(locale, "/contact", t("contactTitle"), t("contactLede"));
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  prepareLocale((await params).locale);
  const t = await getTranslations("pages");

  return (
    <Frame>
      <PageHeading
        crumb={t("home")}
        eyebrow={t("contactEyebrow")}
        title={t("contactTitle")}
        lede={t("contactLede")}
      />
      <ul className="mt-6 flex flex-wrap gap-4 text-sm font-bold">
        <li>
          <a className="text-primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </li>
        <li>
          <a className="text-primary" href={profile.phoneHref}>
            {profile.phoneDisplay}
          </a>
        </li>
        <li>
          <a className="text-primary" href={profile.facebook}>
            Facebook
          </a>
        </li>
      </ul>
      <ContactForm />
    </Frame>
  );
}
