"use client";

import { useTheme } from "@/components/ThemeProvider";
import { useI18n } from "@/components/I18nProvider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { messages: t } = useI18n();

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label={theme === "dark" ? t.lightMode : t.darkMode}
      title={theme === "dark" ? t.lightMode : t.darkMode}
    >
      <span aria-hidden>{theme === "dark" ? "☀" : "☾"}</span>
      <span>{theme === "dark" ? t.lightMode : t.darkMode}</span>
    </button>
  );
}
