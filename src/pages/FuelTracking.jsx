import { useState } from "react";
import { useVehicles } from "../context/VehicleContext";
import SkeletonCard from "../components/SkeletonCard";

const emptyForm = {
  vehicleId: "", date: "", liters: "", costPerLiter: "",
  totalCost: "", odometer: "", station: "",
};

export default function FuelTracking() {
  const { vehicles, fuelLogs, loading, handleAddFuel, handleDeleteFuel } = useVehicles();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [filterVehicle, setFilterVehicle] = useState("all");

  function getVehicleName(id) {
    const v = vehicles.find((v) => v.id === Number(id));
    return v ? `${v.make} ${v.model}` : "Unknown";
  }

  function handleChange(e) {
    const updated = { ...form, [e.target.name]: e.target.value };
    if (e.target.name === "liters" || e.target.name === "costPerLiter") {
      const l = e.target.name === "liters" ? e.target.value : updated.liters;
      const c = e.target.name === "costPerLiter" ? e.target.value : updated.costPerLiter;
      if (l && c) updated.totalCost = (parseFloat(l) * parseFloat(c)).toFixed(2);
    }
    setForm(updated);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.vehicleId || !form.date || !form.liters) {
      alert("Fill all required fields.");
      return;
    }
    await handleAddFuel({
      ...form,
      vehicleId: Number(form.vehicleId),
      liters: Number(form.liters),
      costPerLiter: Number(form.costPerLiter),
      totalCost: Number(form.totalCost),
      odometer: Number(form.odometer),
    });
    setForm(emptyForm);
    setShowForm(false);
  }

  const filtered =
    filterVehicle === "all"
      ? fuelLogs
      : fuelLogs.filter((f) => f.vehicleId === Number(filterVehicle));
  const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
  const totalLiters = filtered.reduce((s, f) => s + Number(f.liters), 0);
  const totalCost = filtered.reduce((s, f) => s + Number(f.totalCost), 0);
  const avgCostPerLiter = filtered.length ? (totalCost / totalLiters).toFixed(2) : 0;

  if (loading)
    return (
      <div className="page">
        <div className="page-header"><h1>Fuel Tracking</h1></div>
        <div className="cards-grid">{[1, 2, 3].map((n) => <SkeletonCard key={n} />)}</div>
      </div>
    );

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Fuel Tracking</h1>
          <p className="subtitle">
            {filtered.length} logs ·{" "}
            <span style={{ color: "var(--accent3)" }}>{totalLiters.toFixed(1)}L</span> total ·{" "}
            <span style={{ color: "var(--green)" }}>₹{totalCost.toLocaleString()}</span>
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
              <option key={v.id} value={v.id}>
                {v.make} {v.model}
              </option>
            ))}
          </select>
          <button
            className="btn-primary"
            onClick={() => setShowForm(!showForm)}
            style={showForm ? { background: "rgba(255,255,255,0.06)", color: "var(--text-muted)", boxShadow: "none", border: "1px solid var(--border)" } : {}}
          >
            {showForm ? "✕ Cancel" : "+ Log Fuel"}
          </button>
        </div>
      </div>

      {/* Fuel Stat Cards */}
      <div className="fuel-stats">
        {[
          { label: "Total Fuel", value: `${totalLiters.toFixed(1)}L`, color: "var(--accent3)", icon: "🛢️" },
          { label: "Total Cost", value: `₹${totalCost.toLocaleString()}`, color: "var(--green)", icon: "💰" },
          { label: "Avg ₹/Liter", value: `₹${avgCostPerLiter}`, color: "var(--orange)", icon: "📈" },
          { label: "Fill-ups", value: filtered.length, color: "var(--accent2)", icon: "⛽" },
        ].map((s, i) => (
          <div key={s.label} className="fuel-stat-card" style={{ animationDelay: `${i * 0.06}s` }}>
            <div style={{ fontSize: "1.6rem", marginBottom: "8px" }}>{s.icon}</div>
            <p className="fsc-value" style={{ color: s.color }}>{s.value}</p>
            <p className="fsc-label">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Add Fuel Form */}
      {showForm && (
        <div className="form-container" style={{ marginBottom: "32px" }}>
          <div style={{ marginBottom: "24px", display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "10px",
              background: "linear-gradient(135deg, var(--accent), var(--accent3))",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem",
            }}>⛽</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, letterSpacing: "-0.3px" }}>
              Log Fuel Fill-up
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
                <label>Liters *</label>
                <input type="number" name="liters" value={form.liters} onChange={handleChange} placeholder="e.g. 40" step="0.1" />
              </div>
              <div className="form-group">
                <label>Cost per Liter (₹)</label>
                <input type="number" name="costPerLiter" value={form.costPerLiter} onChange={handleChange} placeholder="e.g. 102.5" step="0.01" />
              </div>
              <div className="form-group">
                <label>
                  Total Cost (₹)
                  <span style={{ color: "var(--accent3)", fontSize: "0.72rem", marginLeft: "8px", textTransform: "none", letterSpacing: 0 }}>
                    auto-calculated
                  </span>
                </label>
                <input type="number" name="totalCost" value={form.totalCost} onChange={handleChange} placeholder="e.g. 4100" />
              </div>
              <div className="form-group">
                <label>Odometer (km)</label>
                <input type="number" name="odometer" value={form.odometer} onChange={handleChange} placeholder="e.g. 45200" />
              </div>
              <div className="form-group" style={{ gridColumn: "1/-1" }}>
                <label>Fuel Station</label>
                <input name="station" value={form.station} onChange={handleChange} placeholder="e.g. HP Petrol Pump, Banjara Hills" />
              </div>
            </div>
            <button type="submit" className="btn-primary" style={{ minWidth: "150px" }}>
              Save Log →
            </button>
          </form>
        </div>
      )}

      {/* Table */}
      {sorted.length === 0 ? (
        <div className="empty-text" style={{ marginTop: "40px" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>⛽</div>
          <p style={{ fontWeight: 600, color: "var(--text-muted)" }}>No fuel logs found</p>
          <p style={{ fontSize: "0.85rem", color: "var(--text-dim)", marginTop: "6px" }}>
            Click "+ Log Fuel" to record your first fill-up.
          </p>
        </div>
      ) : (
        <div className="fuel-table-wrap">
          <table className="vehicle-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Vehicle</th>
                <th>Liters</th>
                <th>₹/Liter</th>
                <th>Total Cost</th>
                <th>Odometer</th>
                <th>Station</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((f) => (
                <tr key={f.id}>
                  <td style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>{f.date}</td>
                  <td style={{ fontWeight: 600 }}>{getVehicleName(f.vehicleId)}</td>
                  <td>
                    <span style={{ color: "var(--accent3)", fontWeight: 700, fontFamily: "var(--font-mono)" }}>
                      {Number(f.liters).toFixed(1)}L
                    </span>
                  </td>
                  <td style={{ color: "var(--text-muted)" }}>₹{Number(f.costPerLiter).toFixed(2)}</td>
                  <td>
                    <strong style={{ color: "var(--green)", fontFamily: "var(--font-mono)" }}>
                      ₹{Number(f.totalCost).toLocaleString()}
                    </strong>
                  </td>
                  <td style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
                    {Number(f.odometer).toLocaleString()} km
                  </td>
                  <td style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>{f.station}</td>
                  <td>
                    <button
                      className="btn-delete-sm"
                      onClick={() => handleDeleteFuel(f.id)}
                      title="Delete log"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
