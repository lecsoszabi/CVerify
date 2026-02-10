import { cookies } from "next/headers";
import { ThemeMode, normalizeTheme, themeCookieName } from "@/lib/theme";

export async function getThemeFromCookie(): Promise<ThemeMode> {
  const store = await cookies();
  return normalizeTheme(store.get(themeCookieName)?.value);
}
