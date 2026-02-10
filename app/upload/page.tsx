"use client";

import { useRouter } from "next/navigation";
import { UploadDropzone } from "@/components/UploadDropzone";
import { useI18n } from "@/components/I18nProvider";

export default function UploadPage() {
  const router = useRouter();
  const { messages: t } = useI18n();

  return (
    <section className="stack">
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{t.uploadTitle}</h2>
        <p className="small">{t.uploadHelp}</p>
      </div>
      <UploadDropzone onUploaded={(id) => router.push(`/evaluate/${id}`)} />
    </section>
  );
}
