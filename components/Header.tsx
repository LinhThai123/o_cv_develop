"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { profile } from "@/content/profile";
import { Link, usePathname } from "@/i18n/navigation";

const items = [
  { href: "/projects", key: "projects" },
  { href: "/products", key: "products" },
  { href: "/services", key: "services" },
  { href: "/blog", key: "blog" },
  { href: "/cv", key: "cv" },
] as const;

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const search = useSearchParams();
  const [open, setOpen] = useState(false);
  const other = locale === "vi" ? "en" : "vi";
  const query = search.toString();

  // Đóng menu mobile khi đổi trang (điều chỉnh state trong render thay vì useEffect).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  const languageHref = query ? `${pathname}?${query}` : pathname;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        {t("skip")}
      </a>
      <div className="relative mx-auto flex min-h-[72px] w-full max-w-[1248px] items-center px-6">
        <Link href="/" className="flex items-center gap-2.5 font-extrabold">
          <span className="rounded-full bg-container p-0.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-xs text-on-primary">
              {profile.initials}
            </span>
          </span>
          {profile.name}
        </Link>
        <nav
          aria-label={t("primary")}
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 lg:flex"
        >
          {items.map((item) => {
            const current = isCurrent(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={
                  current
                    ? "rounded-full border border-primary px-3 py-1.5 font-semibold text-ink"
                    : "px-1 py-1.5 text-ink hover:text-primary"
                }
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link
            href={languageHref}
            locale={other}
            hrefLang={other}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-3 text-sm font-bold text-ink hover:border-primary"
            aria-label={t("language")}
          >
            <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18" />
              <path d="M12 3c2.4 2.6 3.6 5.7 3.6 9s-1.2 6.4-3.6 9c-2.4-2.6-3.6-5.7-3.6-9s1.2-6.4 3.6-9z" />
            </svg>
            VI · EN
          </Link>
          <Link
            href="/contact"
            className="hidden h-10 items-center rounded-full bg-primary px-4 text-sm font-bold text-on-primary hover:bg-primary-hover sm:inline-flex"
          >
            {t("contact")}
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-label={open ? t("close") : t("menu")}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? t("close") : t("menu")}</span>
            <span aria-hidden className="flex w-4 flex-col gap-1">
              <span className="h-0.5 bg-ink" />
              <span className="h-0.5 bg-ink" />
              <span className="h-0.5 bg-ink" />
            </span>
          </button>
        </div>
      </div>
      {open ? (
        <nav aria-label={t("primary")} className="border-t border-line lg:hidden">
          <div className="mx-auto w-full max-w-[1248px] px-6 py-3">
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-xl px-3 py-3 font-bold hover:bg-container"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="block rounded-xl px-3 py-3 font-bold hover:bg-container">
                {t("contact")}
              </Link>
            </li>
          </ul>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
