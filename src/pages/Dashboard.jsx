import { useVehicles } from "../context/VehicleContext";
import { useNavigate } from "react-router-dom";
import SkeletonCard from "../components/SkeletonCard";

export default function Dashboard() {
  const { stats, vehicles, maintenanceAlerts, fuelLogs, loading } = useVehicles();
  const navigate = useNavigate();

  const statCards = [
    { label: "Total Vehicles", value: stats.total, color: "blue", icon: "🚘", path: "/vehicles" },
    { label: "Available", value: stats.available, color: "green", icon: "✅", path: "/vehicles" },
    { label: "In Service", value: stats.inService, color: "orange", icon: "🔧", path: "/vehicles" },
    { label: "Overdue Alerts", value: stats.overdueAlerts, color: "red", icon: "🔔", path: "/maintenance" },
  ];

  const recent = [...vehicles].slice(-3).reverse();
  const urgentAlerts = maintenanceAlerts.filter((a) => a.status === "Overdue" || a.priority === "High").slice(0, 3);
  const recentFuel = [...fuelLogs].slice(-3).reverse();

  if (loading) return (
    <div className="page">
      <div className="page-header"><h1>Dashboard</h1></div>
      <div className="stats-grid">{[1,2,3,4].map(n => <SkeletonCard key={n} />)}</div>
    </div>
  );

  const user = localStorage.getItem("vms_user") || "Admin";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="subtitle">{greeting}, {user}! Here's your fleet overview.</p>
        </div>
        <button className="btn-primary" onClick={() => navigate("/add")}>
          + Add Vehicle
        </button>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {statCards.map((card) => (
          <div
            key={card.label}
            className={`stat-card ${card.color}`}
            onClick={() => navigate(card.path)}
            style={{ cursor: "pointer" }}
          >
            <span className="stat-icon">{card.icon}</span>
            <div>
              <p className="stat-value">{card.value}</p>
              <p className="stat-label">{card.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Cost Strip */}
      <div className="cost-strip">
        <div className="cost-item">
          <span>💰 Total Fuel Cost</span>
          <strong>₹{stats.totalFuelCost.toLocaleString()}</strong>
        </div>
        <div className="cost-item">
          <span>🔧 Total Service Cost</span>
          <strong>₹{stats.totalServiceCost.toLocaleString()}</strong>
        </div>
        <div className="cost-item">
          <span>📋 Total Records</span>
          <strong>{fuelLogs.length + stats.total}</strong>
        </div>
      </div>

      {/* Panels Grid */}
      <div className="dashboard-grid">
        {/* Recent Vehicles */}
        <div className="dash-panel">
          <div className="panel-header">
            <h2>🚗 Recent Vehicles</h2>
            <button className="btn-link" onClick={() => navigate("/vehicles")}>View All →</button>
          </div>
          {recent.length === 0 ? (
            <p className="empty-text">No vehicles yet.</p>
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
                  <tr key={v.id} style={{ cursor: "pointer" }} onClick={() => navigate("/vehicles")}>
                    <td>{v.make} {v.model} <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>({v.year})</span></td>
                    <td style={{ fontFamily: "monospace", letterSpacing: "1px" }}>{v.plate}</td>
                    <td>
                      <span className={`badge ${v.status === "Available" ? "green" : v.status === "In Service" ? "orange" : "red"}`}>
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
            <button className="btn-link" onClick={() => navigate("/maintenance")}>View All →</button>
          </div>
          {urgentAlerts.length === 0 ? (
            <p className="empty-text" style={{ textAlign: "center" }}>✅ No urgent alerts!</p>
          ) : (
            <div className="alert-list">
              {urgentAlerts.map((a) => (
                <div
                  key={a.id}
                  className={`alert-item ${a.status === "Overdue" ? "overdue" : "pending"}`}
                  style={{ cursor: "pointer" }}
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
            <button className="btn-link" onClick={() => navigate("/fuel")}>View All →</button>
          </div>
          {recentFuel.length === 0 ? (
            <p className="empty-text">No fuel logs yet.</p>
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
                    <td style={{ color: "var(--text-muted)" }}>{f.date}</td>
                    <td>{f.liters}L</td>
                    <td style={{ color: "var(--green)", fontWeight: 600 }}>₹{Number(f.totalCost).toLocaleString()}</td>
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
