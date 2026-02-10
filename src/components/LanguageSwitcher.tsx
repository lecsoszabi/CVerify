"use client";

import { useRouter } from "next/navigation";
import { useI18n } from "@/components/I18nProvider";

export function LanguageSwitcher() {
  const { locale, messages, setLocale } = useI18n();
  const router = useRouter();

  return (
    <label className="control-pill">
      <span className="small">{messages.language}</span>
      <select
        className="control-select"
        value={locale}
        onChange={(e) => {
          const next = e.target.value === "hu" ? "hu" : "en";
          setLocale(next);
          router.refresh();
        }}
      >
        <option value="en">{messages.english}</option>
        <option value="hu">{messages.hungarian}</option>
      </select>
    </label>
  );
}
