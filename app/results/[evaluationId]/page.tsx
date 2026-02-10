import { CategoryBar } from "@/components/CategoryBar";
import { IssueList } from "@/components/IssueList";
import { ScoreCard } from "@/components/ScoreCard";
import { SuggestionCard } from "@/components/SuggestionCard";
import { Evaluation } from "@/domain/entities";
import { getMessages } from "@/lib/i18n";
import { getLocaleFromCookie } from "@/lib/i18n.server";

async function getEvaluation(id: string): Promise<Evaluation> {
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const res = await fetch(`${base}/api/evaluations/${id}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Could not load evaluation");
  }
  return res.json();
}

export default async function ResultsPage({ params }: { params: Promise<{ evaluationId: string }> }) {
  const locale = await getLocaleFromCookie();
  const t = getMessages(locale);
  const { evaluationId } = await params;
  const evaluation = await getEvaluation(evaluationId);

  return (
    <section className="stack">
      <ScoreCard overallScore={evaluation.overallScore} title={t.overallScore} />

      <div className="card stack">
        <h3 style={{ margin: 0 }}>{t.categoryBreakdown}</h3>
        {evaluation.categoryScores.map((score) => (
          <CategoryBar key={score.category} category={score.category} score={score.score} labels={t} />
        ))}
      </div>

      <div className="card stack">
        <h3 style={{ margin: 0 }}>{t.strengths}</h3>
        <ul style={{ margin: 0 }}>
          {evaluation.strengths.map((s, i) => (
            <li key={`${s}-${i}`}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="stack">
        <h3 style={{ margin: 0 }}>{t.issues}</h3>
        <IssueList issues={evaluation.issues} labels={t} />
      </div>

      {evaluation.rewriteSuggestions?.length ? (
        <div className="stack">
          <h3 style={{ margin: 0 }}>{t.suggestedRewrites}</h3>
          {evaluation.rewriteSuggestions.map((item, i) => (
            <SuggestionCard key={`${item}-${i}`} text={item} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
