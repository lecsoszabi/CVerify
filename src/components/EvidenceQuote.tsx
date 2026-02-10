export function EvidenceQuote({ text }: { text: string }) {
  return (
    <blockquote
      style={{
        margin: 0,
        padding: "8px 12px",
        borderLeft: "3px solid #9fb3c8",
        color: "var(--muted)",
        background: "#f8fbfd"
      }}
    >
      {text}
    </blockquote>
  );
}
