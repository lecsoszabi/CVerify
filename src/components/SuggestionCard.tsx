export function SuggestionCard({ text }: { text: string }) {
  return (
    <div className="card" style={{ borderColor: "#b5ead7" }}>
      <p style={{ margin: 0 }}>{text}</p>
    </div>
  );
}
