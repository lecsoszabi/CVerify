export function ErrorToast({ message }: { message: string }) {
  return (
    <div className="card" style={{ borderColor: "#f1aeb5", background: "#fff5f5" }}>
      <p className="error" style={{ margin: 0 }}>
        {message}
      </p>
    </div>
  );
}
