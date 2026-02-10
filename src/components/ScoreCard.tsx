export function ScoreCard({ overallScore, title }: { overallScore: number; title: string }) {
  return (
    <div className="card">
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      <p style={{ fontSize: "2rem", margin: 0 }}>{overallScore}/100</p>
    </div>
  );
}
