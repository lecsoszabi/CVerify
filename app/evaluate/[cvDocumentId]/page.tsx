"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ProgressIndicator } from "@/components/ProgressIndicator";
import { ErrorToast } from "@/components/ErrorToast";
import { useI18n } from "@/components/I18nProvider";

export default function EvaluatePage() {
  const params = useParams<{ cvDocumentId: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { messages: t } = useI18n();

  async function runEvaluation() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/cv/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cvDocumentId: params.cvDocumentId,
          includeRewriteSuggestions: true
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? t.evaluationFailed);
      }

      router.push(`/results/${data.evaluationId}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : t.evaluationFailed);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="stack">
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.evaluateTitle}</h2>
        <p className="small">
          {t.cvId}: {params.cvDocumentId}
        </p>
        <button disabled={loading} onClick={() => void runEvaluation()}>
          {t.startEvaluation}
        </button>
      </div>

      {loading ? <ProgressIndicator label={t.evaluating} /> : null}
      {error ? <ErrorToast message={error} /> : null}
    </section>
  );
}
