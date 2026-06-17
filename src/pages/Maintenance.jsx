import { useState } from "react";
import { useVehicles } from "../context/VehicleContext";
import SkeletonCard from "../components/SkeletonCard";

const emptyForm = {
  vehicleId: "", title: "", description: "", dueDate: "",
  dueMileage: "", priority: "Medium", status: "Pending",
};

const priorityColor = { High: "var(--red)", Medium: "var(--orange)", Low: "var(--green)" };
const statusColor = { Overdue: "var(--red)", Pending: "var(--orange)", Done: "var(--green)" };

export default function Maintenance() {
  const {
    vehicles, maintenanceAlerts, loading,
    handleAddAlert, handleUpdateAlertStatus, handleDeleteAlert,
  } = useVehicles();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [filterStatus, setFilterStatus] = useState("all");

  function getVehicleName(id) {
    const v = vehicles.find((v) => v.id === Number(id));
    return v ? `${v.make} ${v.model}` : "Unknown";
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.vehicleId || !form.title || !form.dueDate) {
      alert("Fill required fields.");
      return;
    }
    await handleAddAlert({
      ...form,
      vehicleId: Number(form.vehicleId),
      dueMileage: form.dueMileage ? Number(form.dueMileage) : null,
    });
    setForm(emptyForm);
    setShowForm(false);
  }

  const filtered =
    filterStatus === "all"
      ? maintenanceAlerts
      : maintenanceAlerts.filter((a) => a.status === filterStatus);

  const overdue = maintenanceAlerts.filter((a) => a.status === "Overdue").length;
  const pending = maintenanceAlerts.filter((a) => a.status === "Pending").length;
  const done = maintenanceAlerts.filter((a) => a.status === "Done").length;

  if (loading)
    return (
      <div className="page">
        <div className="page-header"><h1>Maintenance Alerts</h1></div>
        <div className="cards-grid">{[1, 2, 3].map((n) => <SkeletonCard key={n} />)}</div>
      </div>
    );

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Maintenance Alerts</h1>
          <p className="subtitle">
            <span style={{ color: "var(--red)" }}>{overdue} overdue</span>
            {" · "}
            <span style={{ color: "var(--orange)" }}>{pending} pending</span>
            {" · "}
            <span style={{ color: "var(--green)" }}>{done} done</span>
          </p>
        </div>
        <div className="header-actions">
          <select
            className="filter-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="Overdue">🔴 Overdue</option>
            <option value="Pending">🟡 Pending</option>
            <option value="Done">🟢 Done</option>
          </select>
          <button
            className="btn-primary"
            onClick={() => setShowForm(!showForm)}
            style={showForm ? { background: "rgba(255,255,255,0.06)", color: "var(--text-muted)", boxShadow: "none", border: "1px solid var(--border)" } : {}}
          >
            {showForm ? "✕ Cancel" : "+ Add Alert"}
          </button>
        </div>
      </div>

      {/* Overdue Banner */}
      {overdue > 0 && (
        <div className="overdue-banner">
          <span style={{ fontSize: "1.4rem" }}>🚨</span>
          <div>
            <strong style={{ color: "#fca5a5" }}>
              {overdue} overdue maintenance {overdue === 1 ? "alert" : "alerts"}!
            </strong>
            <p style={{ fontSize: "0.85rem", color: "rgba(252,165,165,0.7)", marginTop: "2px" }}>
              Please take action to keep your fleet in top condition.
            </p>
          </div>
        </div>
      )}

      {/* Add Alert Form */}
      {showForm && (
        <div className="form-container" style={{ marginBottom: "32px" }}>
          <div style={{ marginBottom: "24px", display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "10px",
              background: "linear-gradient(135deg, var(--orange), var(--red))",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem",
            }}>🔔</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, letterSpacing: "-0.3px" }}>
              Add Maintenance Alert
            </h3>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Vehicle *</label>
                <select name="vehicleId" value={form.vehicleId} onChange={handleChange}>
                  <option value="">Select Vehicle</option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>{v.make} {v.model} — {v.plate}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Alert Title *</label>
                <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Oil Change Due" />
              </div>
              <div className="form-group">
                <label>Due Date *</label>
                <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Due Mileage (km)</label>
                <input type="number" name="dueMileage" value={form.dueMileage} onChange={handleChange} placeholder="e.g. 50000" />
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  style={{ color: priorityColor[form.priority], fontWeight: 600 }}
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  style={{ color: statusColor[form.status], fontWeight: 600 }}
                >
                  <option value="Pending">Pending</option>
                  <option value="Overdue">Overdue</option>
                  <option value="Done">Done</option>
                </select>
              </div>
              <div className="form-group" style={{ gridColumn: "1/-1" }}>
                <label>Description</label>
                <input name="description" value={form.description} onChange={handleChange} placeholder="Details about the maintenance task..." />
              </div>
            </div>
            <button type="submit" className="btn-primary" style={{ minWidth: "150px" }}>
              Save Alert →
            </button>
          </form>
        </div>
      )}

      {/* Alert List */}
      {filtered.length === 0 ? (
        <div className="empty-text" style={{ marginTop: "40px" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>✅</div>
          <p style={{ fontWeight: 600, color: "var(--green)" }}>All clear!</p>
          <p style={{ fontSize: "0.85rem", color: "var(--text-dim)", marginTop: "6px" }}>
            No maintenance alerts found for the selected filter.
          </p>
        </div>
      ) : (
        <div className="maintenance-list">
          {filtered.map((a, i) => (
            <div
              key={a.id}
              className={`maintenance-card ${a.status === "Overdue" ? "overdue-card" : a.status === "Done" ? "done-card" : ""}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="maint-left" style={{ flex: 1 }}>
                <div className="maint-title-row">
                  <h3>{a.title}</h3>
                  <span className={`badge ${a.priority === "High" ? "red" : a.priority === "Medium" ? "orange" : "green"}`}>
                    {a.priority}
                  </span>
                  <span className={`badge ${a.status === "Overdue" ? "red" : a.status === "Done" ? "green" : "orange"}`}>
                    {a.status}
                  </span>
                </div>
                <p className="maint-vehicle">🚗 {getVehicleName(a.vehicleId)}</p>
                {a.description && <p className="maint-desc">{a.description}</p>}
                <div className="maint-meta">
                  <span>📅 Due: <strong style={{ color: a.status === "Overdue" ? "var(--red)" : "var(--text)" }}>{a.dueDate}</strong></span>
                  {a.dueMileage && (
                    <span>📍 <strong>{a.dueMileage.toLocaleString()}</strong> km</span>
                  )}
                </div>
              </div>
              <div className="maint-actions">
                {a.status !== "Done" && (
                  <button className="btn-done" onClick={() => handleUpdateAlertStatus(a.id, "Done")}>
                    ✓ Mark Done
                  </button>
                )}
                {a.status === "Done" && (
                  <button className="btn-edit" onClick={() => handleUpdateAlertStatus(a.id, "Pending")}>
                    ↺ Reopen
                  </button>
                )}
                <button className="btn-delete-sm" onClick={() => handleDeleteAlert(a.id)}>
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
