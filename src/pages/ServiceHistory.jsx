import { useState } from "react";
import { useVehicles } from "../context/VehicleContext";
import SkeletonCard from "../components/SkeletonCard";

const emptyForm = { vehicleId: "", date: "", type: "Oil Change", description: "", cost: "", garage: "", odometer: "" };
const serviceTypes = ["Oil Change", "Brake Service", "Tyre Rotation", "Full Service", "AC Service", "Engine Repair", "Battery Replacement", "Wheel Alignment", "Other"];

export default function ServiceHistory() {
  const { vehicles, serviceHistory, loading, handleAddService, handleDeleteService } = useVehicles();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [filterVehicle, setFilterVehicle] = useState("all");

  function getVehicleName(id) {
    const v = vehicles.find((v) => v.id === Number(id));
    return v ? `${v.make} ${v.model}` : "Unknown";
  }

  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.vehicleId || !form.date || !form.cost) { alert("Fill all required fields."); return; }
    await handleAddService({ ...form, vehicleId: Number(form.vehicleId), cost: Number(form.cost), odometer: Number(form.odometer) });
    setForm(emptyForm);
    setShowForm(false);
  }

  const filtered = filterVehicle === "all" ? serviceHistory : serviceHistory.filter((s) => s.vehicleId === Number(filterVehicle));
  const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
  const totalCost = filtered.reduce((sum, s) => sum + Number(s.cost), 0);

  if (loading) return <div className="page"><h1>Service History</h1><div className="cards-grid">{[1,2,3].map(n=><SkeletonCard key={n}/>)}</div></div>;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>🔧 Service History</h1>
          <p className="subtitle">Total records: {filtered.length} • Total cost: ₹{totalCost.toLocaleString()}</p>
        </div>
        <div className="header-actions">
          <select className="filter-select" value={filterVehicle} onChange={(e) => setFilterVehicle(e.target.value)}>
            <option value="all">All Vehicles</option>
            {vehicles.map((v) => <option key={v.id} value={v.id}>{v.make} {v.model}</option>)}
          </select>
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "+ Add Record"}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-container" style={{marginBottom: "28px"}}>
          <h3 style={{marginBottom:"16px"}}>Add Service Record</h3>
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
                <label>Service Type</label>
                <select name="type" value={form.type} onChange={handleChange}>
                  {serviceTypes.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Cost (₹) *</label>
                <input type="number" name="cost" value={form.cost} onChange={handleChange} placeholder="e.g. 2500" />
              </div>
              <div className="form-group">
                <label>Garage / Service Center</label>
                <input name="garage" value={form.garage} onChange={handleChange} placeholder="e.g. City Auto" />
              </div>
              <div className="form-group">
                <label>Odometer (km)</label>
                <input type="number" name="odometer" value={form.odometer} onChange={handleChange} placeholder="e.g. 45000" />
              </div>
              <div className="form-group" style={{gridColumn:"1/-1"}}>
                <label>Description</label>
                <input name="description" value={form.description} onChange={handleChange} placeholder="Details about the service..." />
              </div>
            </div>
            <button type="submit" className="btn-primary">Save Record</button>
          </form>
        </div>
      )}

      {sorted.length === 0 ? <p className="empty-text">No service records found.</p> : (
        <div className="service-list">
          {sorted.map((s) => (
            <div key={s.id} className="service-card">
              <div className="service-card-left">
                <span className="service-type-badge">{s.type}</span>
                <h3>{getVehicleName(s.vehicleId)}</h3>
                <p className="service-desc">{s.description}</p>
                <div className="service-meta">
                  <span>🏪 {s.garage}</span>
                  <span>📍 {s.odometer?.toLocaleString()} km</span>
                  <span>📅 {s.date}</span>
                </div>
              </div>
              <div className="service-card-right">
                <p className="service-cost">₹{Number(s.cost).toLocaleString()}</p>
                <button className="btn-delete-sm" onClick={() => handleDeleteService(s.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
