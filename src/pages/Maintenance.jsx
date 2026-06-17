import { useState } from "react";
import { useVehicles } from "../context/VehicleContext";
import SkeletonCard from "../components/SkeletonCard";

const emptyForm = { vehicleId: "", title: "", description: "", dueDate: "", dueMileage: "", priority: "Medium", status: "Pending" };

export default function Maintenance() {
  const { vehicles, maintenanceAlerts, loading, handleAddAlert, handleUpdateAlertStatus, handleDeleteAlert } = useVehicles();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [filterStatus, setFilterStatus] = useState("all");

  function getVehicleName(id) {
    const v = vehicles.find((v) => v.id === Number(id));
    return v ? `${v.make} ${v.model}` : "Unknown";
  }

  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.vehicleId || !form.title || !form.dueDate) { alert("Fill required fields."); return; }
    await handleAddAlert({ ...form, vehicleId: Number(form.vehicleId), dueMileage: form.dueMileage ? Number(form.dueMileage) : null });
    setForm(emptyForm);
    setShowForm(false);
  }

  const filtered = filterStatus === "all" ? maintenanceAlerts : maintenanceAlerts.filter((a) => a.status === filterStatus);
  const overdue = maintenanceAlerts.filter((a) => a.status === "Overdue").length;
  const pending = maintenanceAlerts.filter((a) => a.status === "Pending").length;
  const done = maintenanceAlerts.filter((a) => a.status === "Done").length;

  if (loading) return <div className="page"><h1>Maintenance</h1><div className="cards-grid">{[1,2,3].map(n=><SkeletonCard key={n}/>)}</div></div>;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>🔔 Maintenance Alerts</h1>
          <p className="subtitle">{overdue} overdue • {pending} pending • {done} done</p>
        </div>
        <div className="header-actions">
          <select className="filter-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">All Status</option>
            <option value="Overdue">Overdue</option>
            <option value="Pending">Pending</option>
            <option value="Done">Done</option>
          </select>
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "+ Add Alert"}
          </button>
        </div>
      </div>

      {overdue > 0 && (
        <div className="overdue-banner">
          ⚠️ You have <strong>{overdue} overdue</strong> maintenance {overdue === 1 ? "alert" : "alerts"}! Please take action.
        </div>
      )}

      {showForm && (
        <div className="form-container" style={{marginBottom:"28px"}}>
          <h3 style={{marginBottom:"16px"}}>Add Maintenance Alert</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Vehicle *</label>
                <select name="vehicleId" value={form.vehicleId} onChange={handleChange}>
                  <option value="">Select Vehicle</option>
                  {vehicles.map((v) => <option key={v.id} value={v.id}>{v.make} {v.model} — {v.plate}</option>)}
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
                <select name="priority" value={form.priority} onChange={handleChange}>
                  <option>High</option><option>Medium</option><option>Low</option>
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select name="status" value={form.status} onChange={handleChange}>
                  <option>Pending</option><option>Overdue</option><option>Done</option>
                </select>
              </div>
              <div className="form-group" style={{gridColumn:"1/-1"}}>
                <label>Description</label>
                <input name="description" value={form.description} onChange={handleChange} placeholder="Details..." />
              </div>
            </div>
            <button type="submit" className="btn-primary">Save Alert</button>
          </form>
        </div>
      )}

      {filtered.length === 0 ? <p className="empty-text">No alerts found.</p> : (
        <div className="maintenance-list">
          {filtered.map((a) => (
            <div key={a.id} className={`maintenance-card ${a.status === "Overdue" ? "overdue-card" : a.status === "Done" ? "done-card" : ""}`}>
              <div className="maint-left">
                <div className="maint-title-row">
                  <h3>{a.title}</h3>
                  <span className={`badge ${a.priority === "High" ? "red" : a.priority === "Medium" ? "orange" : "green"}`}>{a.priority}</span>
                  <span className={`badge ${a.status === "Overdue" ? "red" : a.status === "Done" ? "green" : "orange"}`}>{a.status}</span>
                </div>
                <p className="maint-vehicle">🚗 {getVehicleName(a.vehicleId)}</p>
                <p className="maint-desc">{a.description}</p>
                <div className="maint-meta">
                  <span>📅 Due: {a.dueDate}</span>
                  {a.dueMileage && <span>📍 {a.dueMileage.toLocaleString()} km</span>}
                </div>
              </div>
              <div className="maint-actions">
                {a.status !== "Done" && (
                  <button className="btn-done" onClick={() => handleUpdateAlertStatus(a.id, "Done")}>Mark Done</button>
                )}
                {a.status === "Done" && (
                  <button className="btn-edit" onClick={() => handleUpdateAlertStatus(a.id, "Pending")}>Reopen</button>
                )}
                <button className="btn-delete-sm" onClick={() => handleDeleteAlert(a.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
