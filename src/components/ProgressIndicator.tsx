export function ProgressIndicator({ label }: { label: string }) {
  return (
    <div className="card">
      <p style={{ margin: 0 }}>{label}</p>
      <div
        style={{
          marginTop: 8,
          width: "100%",
          height: 8,
          borderRadius: 999,
          background: "#d9e2ec",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            width: "65%",
            height: "100%",
            background: "var(--accent)",
            animation: "progressPulse 1.2s ease-in-out infinite alternate"
          }}
        />
      </div>
      <style jsx>{`
        @keyframes progressPulse {
          from { transform: translateX(-10%); }
          to { transform: translateX(10%); }
        }
      `}</style>
    </div>
  );
}
