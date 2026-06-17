import { useState } from "react";
import { useVehicles } from "../context/VehicleContext";
import SkeletonCard from "../components/SkeletonCard";

const emptyForm = { vehicleId: "", date: "", liters: "", costPerLiter: "", totalCost: "", odometer: "", station: "" };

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
    // Auto-calculate total cost
    if (e.target.name === "liters" || e.target.name === "costPerLiter") {
      const l = e.target.name === "liters" ? e.target.value : updated.liters;
      const c = e.target.name === "costPerLiter" ? e.target.value : updated.costPerLiter;
      if (l && c) updated.totalCost = (parseFloat(l) * parseFloat(c)).toFixed(2);
    }
    setForm(updated);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.vehicleId || !form.date || !form.liters) { alert("Fill all required fields."); return; }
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

  const filtered = filterVehicle === "all" ? fuelLogs : fuelLogs.filter((f) => f.vehicleId === Number(filterVehicle));
  const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
  const totalLiters = filtered.reduce((s, f) => s + Number(f.liters), 0);
  const totalCost = filtered.reduce((s, f) => s + Number(f.totalCost), 0);
  const avgCostPerLiter = filtered.length ? (totalCost / totalLiters).toFixed(2) : 0;

  if (loading) return <div className="page"><h1>Fuel Tracking</h1><div className="cards-grid">{[1,2,3].map(n=><SkeletonCard key={n}/>)}</div></div>;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>⛽ Fuel Tracking</h1>
          <p className="subtitle">{filtered.length} logs • {totalLiters.toFixed(1)}L total • ₹{totalCost.toLocaleString()}</p>
        </div>
        <div className="header-actions">
          <select className="filter-select" value={filterVehicle} onChange={(e) => setFilterVehicle(e.target.value)}>
            <option value="all">All Vehicles</option>
            {vehicles.map((v) => <option key={v.id} value={v.id}>{v.make} {v.model}</option>)}
          </select>
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "+ Log Fuel"}
          </button>
        </div>
      </div>

      <div className="fuel-stats">
        <div className="fuel-stat-card">
          <p className="fsc-value">{totalLiters.toFixed(1)}L</p>
          <p className="fsc-label">Total Fuel</p>
        </div>
        <div className="fuel-stat-card">
          <p className="fsc-value">₹{totalCost.toLocaleString()}</p>
          <p className="fsc-label">Total Cost</p>
        </div>
        <div className="fuel-stat-card">
          <p className="fsc-value">₹{avgCostPerLiter}</p>
          <p className="fsc-label">Avg ₹/Liter</p>
        </div>
        <div className="fuel-stat-card">
          <p className="fsc-value">{filtered.length}</p>
          <p className="fsc-label">Fill-ups</p>
        </div>
      </div>

      {showForm && (
        <div className="form-container" style={{marginBottom:"28px"}}>
          <h3 style={{marginBottom:"16px"}}>Log Fuel Fill-up</h3>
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
                <label>Date *</label>
                <input type="date" name="date" value={form.date} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Liters *</label>
                <input type="number" name="liters" value={form.liters} onChange={handleChange} placeholder="e.g. 40" />
              </div>
              <div className="form-group">
                <label>Cost per Liter (₹)</label>
                <input type="number" name="costPerLiter" value={form.costPerLiter} onChange={handleChange} placeholder="e.g. 102.5" />
              </div>
              <div className="form-group">
                <label>Total Cost (₹) — auto calculated</label>
                <input type="number" name="totalCost" value={form.totalCost} onChange={handleChange} placeholder="e.g. 4100" />
              </div>
              <div className="form-group">
                <label>Odometer (km)</label>
                <input type="number" name="odometer" value={form.odometer} onChange={handleChange} placeholder="e.g. 45200" />
              </div>
              <div className="form-group" style={{gridColumn:"1/-1"}}>
                <label>Fuel Station</label>
                <input name="station" value={form.station} onChange={handleChange} placeholder="e.g. HP Petrol Pump" />
              </div>
            </div>
            <button type="submit" className="btn-primary">Save Log</button>
          </form>
        </div>
      )}

      {sorted.length === 0 ? <p className="empty-text">No fuel logs found.</p> : (
        <div className="fuel-table-wrap">
          <table className="vehicle-table">
            <thead>
              <tr>
                <th>Date</th><th>Vehicle</th><th>Liters</th>
                <th>₹/Liter</th><th>Total Cost</th><th>Odometer</th><th>Station</th><th></th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((f) => (
                <tr key={f.id}>
                  <td>{f.date}</td>
                  <td>{getVehicleName(f.vehicleId)}</td>
                  <td>{Number(f.liters).toFixed(1)}L</td>
                  <td>₹{Number(f.costPerLiter).toFixed(2)}</td>
                  <td><strong>₹{Number(f.totalCost).toLocaleString()}</strong></td>
                  <td>{Number(f.odometer).toLocaleString()} km</td>
                  <td>{f.station}</td>
                  <td><button className="btn-delete-sm" onClick={() => handleDeleteFuel(f.id)}>✕</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
