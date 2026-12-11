import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("pages");

  return (
    <div className="mx-auto w-full max-w-[1248px] px-6 py-12">
      <div className="max-w-xl">
      <h1 className="text-5xl font-extrabold">{t("missingTitle")}</h1>
      <p className="mt-4 text-lg leading-8 text-muted">{t("missingLede")}</p>
      <Link href="/" className="mt-6 inline-flex font-bold text-primary">
        {t("back")}
      </Link>
      </div>
    </div>
  );
}
