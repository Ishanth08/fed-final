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
            {!loading && `${filteredVehicles.length} vehicle${filteredVehicles.length !== 1 ? "s" : ""} found`}
          </p>
        </div>
        <div className="header-actions">
          <div style={{ position: "relative" }}>
            <span style={{
              position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)",
              fontSize: "1rem", pointerEvents: "none",
            }}>🔍</span>
            <input
              className="search-input"
              style={{ paddingLeft: "40px" }}
              type="text"
              placeholder="Search make, model, plate…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-primary" onClick={() => navigate("/add")}>+ Add Vehicle</button>
        </div>
      </div>

      {loading ? (
        <div className="cards-grid">
          {[1, 2, 3, 4].map((n) => <SkeletonCard key={n} />)}
        </div>
      ) : filteredVehicles.length === 0 ? (
        <p className="empty-text">🚗 No vehicles found. Try adjusting your search.</p>
      ) : (
        <div className="cards-grid">
          {filteredVehicles.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      )}
    </div>
  );
}
