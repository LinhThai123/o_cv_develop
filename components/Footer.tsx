import { getLocale, getTranslations } from "next-intl/server";
import { getContent } from "@/content";
import { profile } from "@/content/profile";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export async function Footer() {
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();
  const hasReviews = getContent((await getLocale()) as Locale).reviews.length > 0;

  return (
    <footer className="mt-16 border-t border-line">
      <div className="mx-auto grid w-full max-w-[1248px] gap-8 px-6 py-10 sm:grid-cols-3">
        <div>
          <p className="font-extrabold">{profile.name}</p>
          <p className="mt-2 text-sm leading-6 text-muted">{t("tagline")}</p>
        </div>
        <nav aria-label={t("contact")}>
          <p className="text-sm font-bold">{t("contact")}</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              <a className="hover:text-primary" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href={profile.phoneHref}>
                {profile.phoneDisplay}
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href={profile.facebook}>
                Facebook
              </a>
            </li>
          </ul>
        </nav>
        <div className="grid grid-cols-2 gap-6">
          <nav aria-label={t("explore")}>
            <p className="text-sm font-bold">{t("explore")}</p>
            <ul className="mt-2 space-y-1 text-sm">
              {hasReviews ? (
                <li>
                  <Link className="hover:text-primary" href="/reviews">
                    {t("reviews")}
                  </Link>
                </li>
              ) : null}
              <li>
                <Link className="hover:text-primary" href="/cv">
                  CV
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label={t("legal")}>
            <p className="text-sm font-bold">{t("legal")}</p>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <Link className="hover:text-primary" href="/privacy">
                  {t("privacy")}
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary" href="/terms">
                  {t("terms")}
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary" href="/refund">
                  {t("refund")}
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary" href="/seller">
                  {t("seller")}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <p className="mx-auto w-full max-w-[1248px] px-6 pb-8 text-sm leading-6 text-muted">
        © {year} {profile.name}. {t("rights")}
      </p>
    </footer>
  );
}
