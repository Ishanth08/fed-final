import { useVehicles } from "../context/VehicleContext";
import { useNavigate } from "react-router-dom";
import SkeletonCard from "../components/SkeletonCard";

export default function Dashboard() {
  const { stats, vehicles, maintenanceAlerts, fuelLogs, loading } = useVehicles();
  const navigate = useNavigate();

  const statCards = [
    {
      label: "Total Vehicles", value: stats.total, color: "blue",
      icon: "🚘", path: "/vehicles",
      desc: "Fleet size",
    },
    {
      label: "Available", value: stats.available, color: "green",
      icon: "✅", path: "/vehicles",
      desc: "Ready to deploy",
    },
    {
      label: "In Service", value: stats.inService, color: "orange",
      icon: "🔧", path: "/vehicles",
      desc: "Under maintenance",
    },
    {
      label: "Overdue Alerts", value: stats.overdueAlerts, color: "red",
      icon: "🔔", path: "/maintenance",
      desc: "Needs attention",
    },
  ];

  const recent = [...vehicles].slice(-3).reverse();
  const urgentAlerts = maintenanceAlerts
    .filter((a) => a.status === "Overdue" || a.priority === "High")
    .slice(0, 3);
  const recentFuel = [...fuelLogs].slice(-3).reverse();

  if (loading)
    return (
      <div className="page">
        <div className="page-header">
          <div>
            <h1>Dashboard</h1>
            <p className="subtitle">Loading your fleet overview…</p>
          </div>
        </div>
        <div className="stats-grid">
          {[1, 2, 3, 4].map((n) => <SkeletonCard key={n} />)}
        </div>
      </div>
    );

  const user = localStorage.getItem("vms_user") || "Admin";
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="page">
      {/* ── Header ── */}
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="subtitle">
            {greeting},{" "}
            <span style={{ color: "var(--accent2)", fontWeight: 600 }}>{user}</span>
            ! Here's your fleet overview.
          </p>
        </div>
        <button className="btn-primary" onClick={() => navigate("/add")}>
          <span style={{ fontSize: "1.1rem" }}>+</span> Add Vehicle
        </button>
      </div>

      {/* ── Stat Cards ── */}
      <div className="stats-grid">
        {statCards.map((card, i) => (
          <div
            key={card.label}
            className={`stat-card ${card.color}`}
            onClick={() => navigate(card.path)}
            style={{ animationDelay: `${i * 0.08}s`, animationFillMode: "both" }}
          >
            <div className="stat-icon-wrap">
              <span style={{ fontSize: "1.5rem" }}>{card.icon}</span>
            </div>
            <div>
              <p className="stat-value">{card.value}</p>
              <p className="stat-label">{card.label}</p>
              <p style={{ fontSize: "0.72rem", color: "var(--text-dim)", marginTop: "4px" }}>
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Cost Strip ── */}
      <div className="cost-strip">
        <div className="cost-item">
          <span>💰 Total Fuel Cost</span>
          <strong style={{ color: "var(--accent3)" }}>
            ₹{stats.totalFuelCost.toLocaleString()}
          </strong>
        </div>
        <div className="cost-item">
          <span>🔧 Total Service Cost</span>
          <strong style={{ color: "var(--accent2)" }}>
            ₹{stats.totalServiceCost.toLocaleString()}
          </strong>
        </div>
        <div className="cost-item">
          <span>📋 Total Records</span>
          <strong>{fuelLogs.length + stats.total}</strong>
        </div>
      </div>

      {/* ── Panels ── */}
      <div className="dashboard-grid">
        {/* Recent Vehicles */}
        <div className="dash-panel">
          <div className="panel-header">
            <h2>🚗 Recent Vehicles</h2>
            <button className="btn-link" onClick={() => navigate("/vehicles")}>
              View All →
            </button>
          </div>
          {recent.length === 0 ? (
            <p className="empty-text">No vehicles added yet.</p>
          ) : (
            <table className="vehicle-table">
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th>Plate</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((v) => (
                  <tr
                    key={v.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate("/vehicles")}
                  >
                    <td>
                      <span style={{ fontWeight: 600, color: "var(--text-bright)" }}>
                        {v.make} {v.model}
                      </span>
                      <span style={{ color: "var(--text-dim)", fontSize: "0.78rem", marginLeft: "6px" }}>
                        {v.year}
                      </span>
                    </td>
                    <td style={{ fontFamily: "var(--font-mono)", letterSpacing: "1.5px", color: "var(--accent2)", fontSize: "0.85rem" }}>
                      {v.plate}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          v.status === "Available"
                            ? "green"
                            : v.status === "In Service"
                            ? "orange"
                            : "red"
                        }`}
                      >
                        {v.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Urgent Alerts */}
        <div className="dash-panel">
          <div className="panel-header">
            <h2>⚠️ Urgent Alerts</h2>
            <button className="btn-link" onClick={() => navigate("/maintenance")}>
              View All →
            </button>
          </div>
          {urgentAlerts.length === 0 ? (
            <div style={{
              textAlign: "center", padding: "32px 16px",
              background: "rgba(34,211,160,0.04)", borderRadius: "12px",
              border: "1px solid rgba(34,211,160,0.15)",
            }}>
              <div style={{ fontSize: "2rem", marginBottom: "10px" }}>✅</div>
              <p style={{ color: "var(--green)", fontWeight: 600, fontSize: "0.9rem" }}>
                All clear — no urgent alerts!
              </p>
            </div>
          ) : (
            <div className="alert-list">
              {urgentAlerts.map((a) => (
                <div
                  key={a.id}
                  className={`alert-item ${a.status === "Overdue" ? "overdue" : "pending"}`}
                  onClick={() => navigate("/maintenance")}
                >
                  <div>
                    <strong>{a.title}</strong>
                    <p>{a.description}</p>
                  </div>
                  <span className={`badge ${a.status === "Overdue" ? "red" : "orange"}`}>
                    {a.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Fuel Logs */}
        <div className="dash-panel">
          <div className="panel-header">
            <h2>⛽ Recent Fuel Logs</h2>
            <button className="btn-link" onClick={() => navigate("/fuel")}>
              View All →
            </button>
          </div>
          {recentFuel.length === 0 ? (
            <p className="empty-text">No fuel logs recorded yet.</p>
          ) : (
            <table className="vehicle-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Liters</th>
                  <th>Cost</th>
                </tr>
              </thead>
              <tbody>
                {recentFuel.map((f) => (
                  <tr key={f.id}>
                    <td style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>{f.date}</td>
                    <td>
                      <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent3)", fontWeight: 600 }}>
                        {f.liters}L
                      </span>
                    </td>
                    <td style={{ color: "var(--green)", fontWeight: 700, fontFamily: "var(--font-mono)" }}>
                      ₹{Number(f.totalCost).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
