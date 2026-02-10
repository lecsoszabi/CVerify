"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { Locale, Messages, getMessages, normalizeLocale } from "@/lib/i18n";

interface I18nContextValue {
  locale: Locale;
  messages: Messages;
  setLocale: (next: Locale) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ initialLocale, children }: { initialLocale: Locale; children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      messages: getMessages(locale),
      setLocale: (next) => {
        const normalized = normalizeLocale(next);
        setLocaleState(normalized);
        document.cookie = `cv_lang=${normalized}; path=/; max-age=31536000`;
        localStorage.setItem("cv_lang", normalized);
      }
    }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used inside I18nProvider");
  }
  return context;
}
