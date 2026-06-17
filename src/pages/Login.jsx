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
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (username === "admin" && password === "1234") {
        localStorage.setItem("vms_user", "admin");
        navigate("/");
      } else {
        setError("Invalid credentials. Try admin / 1234");
        setLoading(false);
      }
    }, 700);
  }

  return (
    <div className="login-page">
      {/* Animated background orbs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
        <div style={{
          position: "absolute", width: "600px", height: "600px",
          background: "radial-gradient(circle, rgba(108,99,255,0.14) 0%, transparent 65%)",
          top: "-200px", left: "-150px", borderRadius: "50%",
          animation: "orbFloat1 12s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", width: "500px", height: "500px",
          background: "radial-gradient(circle, rgba(56,189,248,0.10) 0%, transparent 65%)",
          bottom: "-150px", right: "-100px", borderRadius: "50%",
          animation: "orbFloat2 15s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", width: "350px", height: "350px",
          background: "radial-gradient(circle, rgba(34,211,160,0.08) 0%, transparent 65%)",
          top: "50%", left: "50%", transform: "translate(-50%,-50%)",
          borderRadius: "50%",
          animation: "orbFloat3 10s ease-in-out infinite",
        }} />
        {/* Grid overlay */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `
            linear-gradient(rgba(108,99,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(108,99,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
        }} />
      </div>

      <div className="login-card" style={{ position: "relative", zIndex: 1 }}>
        {/* Top glow line */}
        <div style={{
          position: "absolute", top: 0, left: "10%", right: "10%", height: "1px",
          background: "linear-gradient(90deg, transparent, var(--accent), var(--accent3), transparent)",
          borderRadius: "1px",
        }} />

        <div className="login-icon-wrap">
          <div className="login-icon-badge">🚘</div>
        </div>

        <h2>VehicleMS</h2>
        <p className="login-hint">Sign in to command your fleet</p>

        <form onSubmit={handleLogin}>
          <div className="form-group" style={{ marginBottom: "20px" }}>
            <label>Username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
              style={{ position: "relative" }}
            />
          </div>
          <div className="form-group" style={{ marginBottom: "28px" }}>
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
            style={{
              opacity: loading ? 0.85 : 1,
              display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
            }}
          >
            {loading ? (
              <>
                <span style={{ display: "inline-block", width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                Authenticating…
              </>
            ) : (
              "Sign In →"
            )}
          </button>
        </form>

        <p style={{
          textAlign: "center", marginTop: "28px", fontSize: "0.82rem",
          color: "var(--text-muted)",
          background: "rgba(108,99,255,0.06)",
          padding: "12px 16px", borderRadius: "10px",
          border: "1px solid rgba(108,99,255,0.15)",
          letterSpacing: "0.01em",
        }}>
          Demo credentials: <strong style={{ color: "var(--accent2)" }}>admin</strong> / <strong style={{ color: "var(--accent3)" }}>1234</strong>
        </p>
      </div>

      <style>{`
        @keyframes orbFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(40px, -50px) scale(1.08); }
          66% { transform: translate(-30px, 30px) scale(0.94); }
        }
        @keyframes orbFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-50px, -40px) scale(1.06); }
          66% { transform: translate(35px, 45px) scale(0.96); }
        }
        @keyframes orbFloat3 {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.15); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
