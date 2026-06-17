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

const fuelOptions = [
  { value: "Petrol", icon: "⛽" },
  { value: "Diesel", icon: "🛢️" },
  { value: "Electric", icon: "⚡" },
  { value: "CNG", icon: "💨" },
];

const statusOptions = [
  { value: "Available", color: "var(--green)" },
  { value: "In Service", color: "var(--orange)" },
  { value: "Unavailable", color: "var(--red)" },
];

export default function VehicleForm({ initialData = {}, onSubmit, submitLabel = "Save" }) {
  // Local state — only this form needs it (state colocation)
  const [form, setForm] = useState({ ...emptyForm, ...initialData });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (!form.make.trim()) newErrors.make = "Make is required";
    if (!form.model.trim()) newErrors.model = "Model is required";
    if (!form.year) newErrors.year = "Year is required";
    if (!form.plate.trim()) newErrors.plate = "Plate number is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit(form);
  }

  return (
    <form className="vehicle-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        {/* Make */}
        <div className="form-group">
          <label>Make</label>
          <input
            name="make"
            value={form.make}
            onChange={handleChange}
            placeholder="e.g. Toyota"
            style={errors.make ? { borderColor: "var(--red)", boxShadow: "0 0 0 3px var(--red-glow)" } : {}}
          />
          {errors.make && (
            <span style={{ fontSize: "0.78rem", color: "var(--red)", marginTop: "2px" }}>
              {errors.make}
            </span>
          )}
        </div>

        {/* Model */}
        <div className="form-group">
          <label>Model</label>
          <input
            name="model"
            value={form.model}
            onChange={handleChange}
            placeholder="e.g. Camry"
            style={errors.model ? { borderColor: "var(--red)", boxShadow: "0 0 0 3px var(--red-glow)" } : {}}
          />
          {errors.model && (
            <span style={{ fontSize: "0.78rem", color: "var(--red)", marginTop: "2px" }}>
              {errors.model}
            </span>
          )}
        </div>

        {/* Year */}
        <div className="form-group">
          <label>Year</label>
          <input
            name="year"
            type="number"
            value={form.year}
            onChange={handleChange}
            placeholder="e.g. 2023"
            min="1990"
            max="2030"
            style={errors.year ? { borderColor: "var(--red)", boxShadow: "0 0 0 3px var(--red-glow)" } : {}}
          />
          {errors.year && (
            <span style={{ fontSize: "0.78rem", color: "var(--red)", marginTop: "2px" }}>
              {errors.year}
            </span>
          )}
        </div>

        {/* Plate */}
        <div className="form-group">
          <label>Plate Number</label>
          <input
            name="plate"
            value={form.plate}
            onChange={handleChange}
            placeholder="e.g. TS01AB1234"
            style={{
              fontFamily: "var(--font-mono)",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              ...(errors.plate ? { borderColor: "var(--red)", boxShadow: "0 0 0 3px var(--red-glow)" } : {}),
            }}
          />
          {errors.plate && (
            <span style={{ fontSize: "0.78rem", color: "var(--red)", marginTop: "2px" }}>
              {errors.plate}
            </span>
          )}
        </div>

        {/* Fuel */}
        <div className="form-group">
          <label>Fuel Type</label>
          <select name="fuel" value={form.fuel} onChange={handleChange}>
            {fuelOptions.map((f) => (
              <option key={f.value} value={f.value}>
                {f.icon} {f.value}
              </option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div className="form-group">
          <label>Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            style={{
              color: statusOptions.find((s) => s.value === form.status)?.color || "var(--text)",
              fontWeight: 600,
            }}
          >
            {statusOptions.map((s) => (
              <option key={s.value} value={s.value}>
                {s.value}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start", minWidth: "160px" }}>
        {submitLabel} →
      </button>
    </form>
  );
}
