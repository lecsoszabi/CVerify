import { getMessages } from "@/lib/i18n";
import { getLocaleFromCookie } from "@/lib/i18n.server";

export default async function HistoryPage() {
  const locale = await getLocaleFromCookie();
  const t = getMessages(locale);

  return (
    <section className="stack">
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.menuHistory}</h2>
        <p className="small">{t.historyPlaceholder}</p>
      </div>
    </section>
  );
}
