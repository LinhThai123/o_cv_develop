import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";

export function assertLocale(value: string): Locale {
  if (!hasLocale(routing.locales, value)) {
    notFound();
  }
  return value;
}

export function prepareLocale(value: string): Locale {
  const locale = assertLocale(value);
  setRequestLocale(locale);
  return locale;
}
