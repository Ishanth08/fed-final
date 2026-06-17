// Vehicle List Page — search + skeleton UI + cards

import { useVehicles } from "../context/VehicleContext";
import VehicleCard from "../components/VehicleCard";
import SkeletonCard from "../components/SkeletonCard";
import { useNavigate } from "react-router-dom";

export default function VehicleList() {
  const { filteredVehicles, loading, searchTerm, setSearchTerm } = useVehicles();
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>All Vehicles</h1>
          <p className="subtitle">
            {!loading && (
              <>
                <span style={{ color: "var(--accent2)", fontWeight: 700 }}>
                  {filteredVehicles.length}
                </span>{" "}
                vehicle{filteredVehicles.length !== 1 ? "s" : ""} in fleet
              </>
            )}
          </p>
        </div>
        <div className="header-actions">
          {/* Search with icon */}
          <div style={{ position: "relative" }}>
            <span style={{
              position: "absolute", left: "14px", top: "50%",
              transform: "translateY(-50%)",
              fontSize: "0.95rem", pointerEvents: "none", color: "var(--text-dim)",
            }}>
              🔍
            </span>
            <input
              className="search-input"
              style={{ paddingLeft: "40px" }}
              type="text"
              placeholder="Search make, model, plate…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-primary" onClick={() => navigate("/add")}>
            <span style={{ fontSize: "1.1rem" }}>+</span> Add Vehicle
          </button>
        </div>
      </div>

      {loading ? (
        <div className="cards-grid">
          {[1, 2, 3, 4, 5, 6].map((n) => <SkeletonCard key={n} />)}
        </div>
      ) : filteredVehicles.length === 0 ? (
        <div className="empty-text" style={{ marginTop: "60px" }}>
          <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🚗</div>
          <p style={{ fontWeight: 600, color: "var(--text-muted)", marginBottom: "8px" }}>
            No vehicles found
          </p>
          <p style={{ fontSize: "0.85rem", color: "var(--text-dim)" }}>
            Try adjusting your search or add a new vehicle.
          </p>
        </div>
      ) : (
        <div className="cards-grid">
          {filteredVehicles.map((v, i) => (
            <div
              key={v.id}
              style={{
                animation: `pageEnter 0.4s var(--ease-expo) both`,
                animationDelay: `${i * 0.05}s`,
              }}
            >
              <VehicleCard vehicle={v} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
