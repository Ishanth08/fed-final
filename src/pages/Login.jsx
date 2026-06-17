import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (username === "admin" && password === "1234") {
        localStorage.setItem("vms_user", "admin");
        navigate("/");
      } else {
        setError("Invalid credentials. Try admin / 1234");
        setLoading(false);
      }
    }, 600);
  }

  return (
    <div className="login-page">
      {/* Decorative blobs */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0,
      }}>
        <div style={{
          position: "absolute", width: "500px", height: "500px",
          background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)",
          top: "-100px", left: "-100px", borderRadius: "50%",
          animation: "floatBlob 8s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", width: "400px", height: "400px",
          background: "radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)",
          bottom: "-80px", right: "-80px", borderRadius: "50%",
          animation: "floatBlob 10s ease-in-out infinite reverse",
        }} />
      </div>

      <div className="login-card" style={{ position: "relative", zIndex: 1 }}>
        <div className="login-icon">🚘</div>
        <h2>VehicleMS</h2>
        <p className="login-hint">Sign in to manage your fleet</p>

        <form onSubmit={handleLogin}>
          <div className="form-group" style={{ marginBottom: "20px" }}>
            <label>Username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
            />
          </div>
          <div className="form-group" style={{ marginBottom: "24px" }}>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </div>
          {error && <p className="error-text">⚠️ {error}</p>}
          <button
            type="submit"
            className="btn-primary full-width"
            disabled={loading}
            style={{ opacity: loading ? 0.8 : 1, position: "relative" }}
          >
            {loading ? "Signing in…" : "Sign In →"}
          </button>
        </form>

        <p style={{
          textAlign: "center", marginTop: "28px", fontSize: "0.85rem",
          color: "var(--text-muted)", background: "rgba(255,255,255,0.03)",
          padding: "12px", borderRadius: "10px", border: "1px solid var(--border)"
        }}>
          Demo: <strong style={{ color: "var(--text)" }}>admin</strong> / <strong style={{ color: "var(--text)" }}>1234</strong>
        </p>
      </div>

      <style>{`
        @keyframes floatBlob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
      `}</style>
    </div>
  );
}
