import { EvaluationIssue } from "@/domain/entities";
import { EvidenceQuote } from "@/components/EvidenceQuote";
import { Messages } from "@/lib/i18n";

export function IssueList({ issues, labels }: { issues: EvaluationIssue[]; labels: Messages }) {
  const getSeverityLabel = (severity: EvaluationIssue["severity"]) =>
    severity === "high" ? labels.severityHigh : severity === "medium" ? labels.severityMedium : labels.severityLow;

  return (
    <div className="stack">
      {issues.map((issue, idx) => (
        <div key={`${issue.title}-${idx}`} className="card stack">
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <strong>{issue.title}</strong>
            <span className={issue.severity === "high" ? "error" : "small"}>{getSeverityLabel(issue.severity)}</span>
          </div>
          <EvidenceQuote text={issue.evidence} />
          <p style={{ margin: 0 }}>{issue.suggestion}</p>
        </div>
      ))}
    </div>
  );
}
