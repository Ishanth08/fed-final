// VehicleForm — reused by Add and Edit pages (covers: State colocation / local state)

import { useState } from "react";

const emptyForm = {
  make: "",
  model: "",
  year: "",
  plate: "",
  fuel: "Petrol",
  status: "Available",
};

export default function VehicleForm({ initialData = {}, onSubmit, submitLabel = "Save" }) {
  // Local state — only this form needs it (state colocation)
  const [form, setForm] = useState({ ...emptyForm, ...initialData });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.make || !form.model || !form.year || !form.plate) {
      alert("Please fill in all fields.");
      return;
    }
    onSubmit(form);
  }

  return (
    <form className="vehicle-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label>Make</label>
          <input name="make" value={form.make} onChange={handleChange} placeholder="e.g. Toyota" />
        </div>
        <div className="form-group">
          <label>Model</label>
          <input name="model" value={form.model} onChange={handleChange} placeholder="e.g. Camry" />
        </div>
        <div className="form-group">
          <label>Year</label>
          <input name="year" type="number" value={form.year} onChange={handleChange} placeholder="e.g. 2023" />
        </div>
        <div className="form-group">
          <label>Plate Number</label>
          <input name="plate" value={form.plate} onChange={handleChange} placeholder="e.g. TS01AB1234" />
        </div>
        <div className="form-group">
          <label>Fuel Type</label>
          <select name="fuel" value={form.fuel} onChange={handleChange}>
            <option>Petrol</option>
            <option>Diesel</option>
            <option>Electric</option>
            <option>CNG</option>
          </select>
        </div>
        <div className="form-group">
          <label>Status</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Available</option>
            <option>In Service</option>
            <option>Unavailable</option>
          </select>
        </div>
      </div>
      <button type="submit" className="btn-primary">{submitLabel}</button>
    </form>
  );
}
