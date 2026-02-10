import { cookies } from "next/headers";
import { Locale, localeCookieName, normalizeLocale } from "@/lib/i18n";

export async function getLocaleFromCookie(): Promise<Locale> {
  const store = await cookies();
  return normalizeLocale(store.get(localeCookieName)?.value);
}
