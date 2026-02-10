import { CategoryScore } from "@/domain/entities";
import { Messages } from "@/lib/i18n";

export function CategoryBar({ category, score, labels }: CategoryScore & { labels: Messages }) {
  const categoryLabel =
    category === "ATS"
      ? labels.categoryATS
      : category === "Impact"
        ? labels.categoryImpact
        : category === "Clarity"
          ? labels.categoryClarity
          : category === "Skills"
            ? labels.categorySkills
            : category === "Experience"
              ? labels.categoryExperience
              : labels.categoryFormatting;

  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <strong>{categoryLabel}</strong>
        <span>{score}</span>
      </div>
      <div style={{ marginTop: 8, height: 8, borderRadius: 999, background: "#d9e2ec" }}>
        <div
          style={{
            width: `${score}%`,
            height: "100%",
            borderRadius: 999,
            background: "var(--accent)",
            transition: "width 420ms ease"
          }}
        />
      </div>
    </div>
  );
}
