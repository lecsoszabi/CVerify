"use client";

import { usePathname } from "next/navigation";
import { useI18n } from "@/components/I18nProvider";

function UploadIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 16V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8.5 8.5L12 5L15.5 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 18.5H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function HistoryIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 12a8 8 0 1 0 2.2-5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 4v4h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M12 10.5V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="7.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function ExpandingMenu() {
  const pathname = usePathname();
  const { messages: t } = useI18n();

  const items = [
    { href: "/upload", label: t.menuUpload, icon: <UploadIcon /> },
    { href: "/history", label: t.menuHistory, icon: <HistoryIcon /> },
    { href: "/", label: t.menuAbout, icon: <InfoIcon /> }
  ] as const;

  return (
    <nav className="exp-menu" aria-label="Primary">
      {items.map((item) => {
        const active = pathname === item.href;
        return (
          <a key={item.href} href={item.href} className={`exp-link ${active ? "active" : ""}`}>
            {item.icon}
            <span>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
