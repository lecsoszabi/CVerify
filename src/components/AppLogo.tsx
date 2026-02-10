import Link from "next/link";

export function AppLogo({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <Link href="/upload" className="logo-link">
      <span className="logo-mark" aria-hidden>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <path d="M8 12.5L10.8 15.3L16.4 9.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>
        <strong className="logo-title">{title}</strong>
        <span className="logo-subtitle">{subtitle}</span>
      </span>
    </Link>
  );
}
