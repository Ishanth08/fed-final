// VehicleCard — displays one vehicle, with edit/delete actions

import { useNavigate } from "react-router-dom";
import { useVehicles } from "../context/VehicleContext";

const fuelIcons = { Petrol: "⛽", Diesel: "🛢️", Electric: "⚡", CNG: "💨" };

export default function VehicleCard({ vehicle }) {
  const { handleDelete } = useVehicles();
  const navigate = useNavigate();

  const statusClass = {
    Available: "badge green",
    "In Service": "badge orange",
    Unavailable: "badge red",
  };

  return (
    <div className="vehicle-card">
      <div className="card-header">
        <div>
          <h3>{vehicle.make} {vehicle.model}</h3>
          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "4px", fontWeight: 500, fontFamily: "'JetBrains Mono', monospace" }}>
          {vehicle.year} • {fuelIcons[vehicle.fuel] || "⛽"} {vehicle.fuel}
        </p>
        </div>
        <span className={statusClass[vehicle.status] || "badge"}>{vehicle.status}</span>
      </div>

      <div className="card-body">
        <p><span>Plate</span><strong style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.95rem", letterSpacing: "2px", color: "var(--text)", background: "rgba(99,102,241,0.1)", padding: "2px 8px", borderRadius: "6px" }}>{vehicle.plate}</strong></p>
        <p><span>Status</span><strong>{vehicle.status}</strong></p>
      </div>

      <div className="card-actions">
        <button className="btn-edit" onClick={() => navigate(`/edit/${vehicle.id}`)}>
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
