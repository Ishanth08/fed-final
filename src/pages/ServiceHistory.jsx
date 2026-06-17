import { useState } from "react";
import { useVehicles } from "../context/VehicleContext";
import SkeletonCard from "../components/SkeletonCard";

const emptyForm = {
  vehicleId: "", date: "", type: "Oil Change", description: "",
  cost: "", garage: "", odometer: "",
};
const serviceTypes = [
  "Oil Change", "Brake Service", "Tyre Rotation", "Full Service",
  "AC Service", "Engine Repair", "Battery Replacement", "Wheel Alignment", "Other",
];

const typeIcons = {
  "Oil Change": "🛢️",
  "Brake Service": "🛑",
  "Tyre Rotation": "🔄",
  "Full Service": "⚙️",
  "AC Service": "❄️",
  "Engine Repair": "🔩",
  "Battery Replacement": "🔋",
  "Wheel Alignment": "⚖️",
  "Other": "🔧",
};

export default function ServiceHistory() {
  const { vehicles, serviceHistory, loading, handleAddService, handleDeleteService } = useVehicles();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [filterVehicle, setFilterVehicle] = useState("all");

  function getVehicleName(id) {
    const v = vehicles.find((v) => v.id === Number(id));
    return v ? `${v.make} ${v.model}` : "Unknown";
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.vehicleId || !form.date || !form.cost) {
      alert("Fill all required fields.");
      return;
    }
    await handleAddService({
      ...form,
      vehicleId: Number(form.vehicleId),
      cost: Number(form.cost),
      odometer: Number(form.odometer),
    });
    setForm(emptyForm);
    setShowForm(false);
  }

  const filtered =
    filterVehicle === "all"
      ? serviceHistory
      : serviceHistory.filter((s) => s.vehicleId === Number(filterVehicle));
  const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
  const totalCost = filtered.reduce((sum, s) => sum + Number(s.cost), 0);

  if (loading)
    return (
      <div className="page">
        <div className="page-header"><h1>Service History</h1></div>
        <div className="cards-grid">{[1, 2, 3].map((n) => <SkeletonCard key={n} />)}</div>
      </div>
    );

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Service History</h1>
          <p className="subtitle">
            <span style={{ color: "var(--accent2)", fontWeight: 700 }}>{filtered.length}</span> records ·{" "}
            Total: <span style={{ color: "var(--green)", fontWeight: 700 }}>₹{totalCost.toLocaleString()}</span>
          </p>
        </div>
        <div className="header-actions">
          <select
            className="filter-select"
            value={filterVehicle}
            onChange={(e) => setFilterVehicle(e.target.value)}
          >
            <option value="all">All Vehicles</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>{v.make} {v.model}</option>
            ))}
          </select>
          <button
            className="btn-primary"
            onClick={() => setShowForm(!showForm)}
            style={showForm ? { background: "rgba(255,255,255,0.06)", color: "var(--text-muted)", boxShadow: "none", border: "1px solid var(--border)" } : {}}
          >
            {showForm ? "✕ Cancel" : "+ Add Record"}
          </button>
        </div>
      </div>

      {/* Add Service Form */}
      {showForm && (
        <div className="form-container" style={{ marginBottom: "32px" }}>
          <div style={{ marginBottom: "24px", display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "10px",
              background: "linear-gradient(135deg, var(--accent), var(--accent2))",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem",
            }}>🔧</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, letterSpacing: "-0.3px" }}>
              Add Service Record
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
                <label>Date *</label>
                <input type="date" name="date" value={form.date} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Service Type</label>
                <select name="type" value={form.type} onChange={handleChange}>
                  {serviceTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Cost (₹) *</label>
                <input type="number" name="cost" value={form.cost} onChange={handleChange} placeholder="e.g. 2500" />
              </div>
              <div className="form-group">
                <label>Garage / Service Center</label>
                <input name="garage" value={form.garage} onChange={handleChange} placeholder="e.g. City Auto Works" />
              </div>
              <div className="form-group">
                <label>Odometer (km)</label>
                <input type="number" name="odometer" value={form.odometer} onChange={handleChange} placeholder="e.g. 45000" />
              </div>
              <div className="form-group" style={{ gridColumn: "1/-1" }}>
                <label>Description</label>
                <input name="description" value={form.description} onChange={handleChange} placeholder="Details about the service performed..." />
              </div>
            </div>
            <button type="submit" className="btn-primary" style={{ minWidth: "150px" }}>
              Save Record →
            </button>
          </form>
        </div>
      )}

      {/* Service Cards */}
      {sorted.length === 0 ? (
        <div className="empty-text" style={{ marginTop: "40px" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>🔧</div>
          <p style={{ fontWeight: 600, color: "var(--text-muted)" }}>No service records found</p>
          <p style={{ fontSize: "0.85rem", color: "var(--text-dim)", marginTop: "6px" }}>
            Add a record to start tracking your vehicle maintenance.
          </p>
        </div>
      ) : (
        <div className="service-list">
          {sorted.map((s, i) => (
            <div key={s.id} className="service-card" style={{ animationDelay: `${i * 0.04}s` }}>
              <div className="service-card-left" style={{ flex: 1 }}>
                {/* Type badge with icon */}
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                  <span style={{
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    width: "32px", height: "32px", borderRadius: "8px",
                    background: "rgba(108,99,255,0.12)", fontSize: "1rem",
                  }}>
                    {typeIcons[s.type] || "🔧"}
                  </span>
                  <span className="service-type-badge">{s.type}</span>
                </div>

                <h3>{getVehicleName(s.vehicleId)}</h3>
                {s.description && <p className="service-desc">{s.description}</p>}
                <div className="service-meta">
                  {s.garage && <span>🏪 {s.garage}</span>}
                  {s.odometer ? <span>📍 <strong>{s.odometer.toLocaleString()}</strong> km</span> : null}
                  <span>📅 {s.date}</span>
                </div>
              </div>

              <div className="service-card-right">
                <p className="service-cost">₹{Number(s.cost).toLocaleString()}</p>
                <button className="btn-delete-sm" onClick={() => handleDeleteService(s.id)}>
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
