export type ThemeMode = "light" | "dark";

const THEME_COOKIE = "cv_theme";

export function normalizeTheme(value: string | undefined | null): ThemeMode {
  return value === "dark" ? "dark" : "light";
}

export const themeCookieName = THEME_COOKIE;
