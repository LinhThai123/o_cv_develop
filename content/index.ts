import { content as en } from "./en";
import type { RoleId } from "./types";
import { content as vi } from "./vi";
import type { Locale } from "@/i18n/routing";

export function getContent(locale: Locale) {
  return locale === "en" ? en : vi;
}

export function resolveRole(role: string | undefined): RoleId {
  return role === "integration" ? "integration" : "general";
}
