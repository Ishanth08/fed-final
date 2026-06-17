// VehicleCard — premium glassmorphism card with glow effects

import { useNavigate } from "react-router-dom";
import { useVehicles } from "../context/VehicleContext";

const fuelIcons = { Petrol: "⛽", Diesel: "🛢️", Electric: "⚡", CNG: "💨" };

const statusGradients = {
  Available: "linear-gradient(135deg, rgba(34,211,160,0.15), rgba(34,211,160,0.04))",
  "In Service": "linear-gradient(135deg, rgba(251,146,60,0.15), rgba(251,146,60,0.04))",
  Unavailable: "linear-gradient(135deg, rgba(248,113,113,0.15), rgba(248,113,113,0.04))",
};

const statusBorderColor = {
  Available: "rgba(34,211,160,0.25)",
  "In Service": "rgba(251,146,60,0.25)",
  Unavailable: "rgba(248,113,113,0.25)",
};

export default function VehicleCard({ vehicle }) {
  const { handleDelete } = useVehicles();
  const navigate = useNavigate();

  const statusClass = {
    Available: "badge green",
    "In Service": "badge orange",
    Unavailable: "badge red",
  };

  const fuelIcon = fuelIcons[vehicle.fuel] || "⛽";

  return (
    <div
      className="vehicle-card"
      style={{
        background: statusGradients[vehicle.status] || "var(--surface)",
        borderColor: statusBorderColor[vehicle.status] || "var(--border)",
      }}
    >
      {/* Decorative top accent line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "2px",
        background: vehicle.status === "Available"
          ? "linear-gradient(90deg, transparent, var(--green), transparent)"
          : vehicle.status === "In Service"
          ? "linear-gradient(90deg, transparent, var(--orange), transparent)"
          : "linear-gradient(90deg, transparent, var(--red), transparent)",
        opacity: 0.7,
      }} />

      <div className="card-header">
        <div style={{ flex: 1 }}>
          <h3 style={{ marginBottom: "4px" }}>
            {vehicle.make}{" "}
            <span style={{ color: "var(--accent2)" }}>{vehicle.model}</span>
          </h3>
          <p style={{
            fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 500,
            fontFamily: "var(--font-mono)", display: "flex", alignItems: "center", gap: "8px",
          }}>
            <span>{vehicle.year}</span>
            <span style={{ color: "var(--border-light)" }}>·</span>
            <span>{fuelIcon} {vehicle.fuel}</span>
          </p>
        </div>
        <span className={statusClass[vehicle.status] || "badge"}>{vehicle.status}</span>
      </div>

      <div className="card-body">
        <p>
          <span>Plate No.</span>
          <strong style={{
            fontFamily: "var(--font-mono)", fontSize: "0.9rem",
            letterSpacing: "2.5px", color: "var(--text-bright)",
            background: "rgba(108,99,255,0.12)", padding: "3px 10px",
            borderRadius: "6px", border: "1px solid rgba(108,99,255,0.2)",
          }}>
            {vehicle.plate}
          </strong>
        </p>
        <p>
          <span>Status</span>
          <strong style={{
            color: vehicle.status === "Available"
              ? "var(--green)"
              : vehicle.status === "In Service"
              ? "var(--orange)"
              : "var(--red)",
            fontWeight: 600,
          }}>
            {vehicle.status}
          </strong>
        </p>
      </div>

      <div className="card-actions">
        <button
          className="btn-edit"
          onClick={() => navigate(`/edit/${vehicle.id}`)}
        >
          ✏️ Edit
        </button>
        <button
          className="btn-delete"
          onClick={() => {
            if (window.confirm(`Delete ${vehicle.make} ${vehicle.model}?`)) {
              handleDelete(vehicle.id);
            }
          }}
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}
