// 404 Not Found Page

import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="page center">
      <div className="not-found">
        {/* Animated glow ring */}
        <div style={{
          position: "relative", display: "inline-block", marginBottom: "8px",
        }}>
          <h1 style={{ position: "relative", zIndex: 1 }}>404</h1>
          <div style={{
            position: "absolute", inset: "-20px",
            background: "radial-gradient(ellipse, rgba(108,99,255,0.2), transparent 70%)",
            filter: "blur(20px)", zIndex: 0,
            animation: "pulse404 3s ease-in-out infinite",
          }} />
        </div>

        <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", margin: "16px 0 12px" }}>
          Oops! This page doesn't exist.
        </p>
        <p style={{ fontSize: "0.9rem", color: "var(--text-dim)", marginBottom: "36px" }}>
          The page you're looking for may have been moved or deleted.
        </p>
        <button className="btn-primary" onClick={() => navigate("/")}>
          ← Back to Dashboard
        </button>
      </div>
      <style>{`
        @keyframes pulse404 {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}
