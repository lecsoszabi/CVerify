"use client";

import { useState } from "react";
import { useI18n } from "@/components/I18nProvider";

export function UploadDropzone({ onUploaded }: { onUploaded: (id: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { messages: t } = useI18n();

  async function handleFile(file: File) {
    setBusy(true);
    setError(null);
    try {
      const form = new FormData();
      form.set("file", file);

      const res = await fetch("/api/cv/upload", { method: "POST", body: form });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? t.uploadFailed);
      }

      onUploaded(data.cvDocumentId);
    } catch (e) {
      setError(e instanceof Error ? e.message : t.uploadFailed);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card stack">
      <label htmlFor="cv-upload">{t.fileLabel}</label>
      <input
        id="cv-upload"
        type="file"
        accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
        disabled={busy}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            void handleFile(file);
          }
        }}
      />
      {busy ? <p className="small">{t.uploading}</p> : null}
      {error ? <p className="error">{error}</p> : null}
    </div>
  );
}
