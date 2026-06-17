export default function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "4px" }}>
        <div className="skeleton-line" style={{ width: "48px", height: "48px", borderRadius: "14px", flexShrink: 0 }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
          <div className="skeleton-line wide" />
          <div className="skeleton-line short" />
        </div>
      </div>
      <div className="skeleton-line medium" style={{ marginTop: "8px" }} />
      <div className="skeleton-line short" />
    </div>
  );
}
