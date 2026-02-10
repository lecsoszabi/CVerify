"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { ThemeMode, normalizeTheme } from "@/lib/theme";

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ initialTheme, children }: { initialTheme: ThemeMode; children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(initialTheme);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme: (next) => {
        const normalized = normalizeTheme(next);
        setThemeState(normalized);
        document.documentElement.dataset.theme = normalized;
        document.cookie = `cv_theme=${normalized}; path=/; max-age=31536000`;
        localStorage.setItem("cv_theme", normalized);
      }
    }),
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return context;
}
