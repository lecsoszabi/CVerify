import "./globals.css";
import type { Metadata } from "next";
import { I18nProvider } from "@/components/I18nProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { getMessages } from "@/lib/i18n";
import { AppLogo } from "@/components/AppLogo";
import { ExpandingMenu } from "@/components/ExpandingMenu";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { getLocaleFromCookie } from "@/lib/i18n.server";
import { getThemeFromCookie } from "@/lib/theme.server";

export const metadata: Metadata = {
  title: "CVerify",
  description: "Upload CV, evaluate quality, and inspect structured issues"
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocaleFromCookie();
  const theme = await getThemeFromCookie();
  const t = getMessages(locale);

  return (
    <html lang={locale} data-theme={theme}>
      <body>
        <ThemeProvider initialTheme={theme}>
          <I18nProvider initialLocale={locale}>
            <main>
              <header className="header-shell">
                <div className="header-top">
                  <AppLogo title={t.appTitle} subtitle={t.appSubtitle} />
                  <div className="header-controls">
                    <LanguageSwitcher />
                    <ThemeToggle />
                  </div>
                </div>
                <ExpandingMenu />
              </header>
              {children}
            </main>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
