// Edit Vehicle Page — Dynamic route /edit/:id (covers: Dynamic routing)

import { useParams, useNavigate } from "react-router-dom";
import { useVehicles } from "../context/VehicleContext";
import VehicleForm from "../components/VehicleForm";

export default function EditVehicle() {
  const { id } = useParams();                          // dynamic param
  const { vehicles, handleUpdate } = useVehicles();
  const navigate = useNavigate();

  const vehicle = vehicles.find((v) => v.id === Number(id));

  if (!vehicle) {
    return (
      <div className="page">
        <p className="empty-text">Vehicle not found.</p>
      </div>
    );
  }

  async function onSubmit(formData) {
    await handleUpdate(vehicle.id, formData);
    navigate("/vehicles");
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Edit Vehicle</h1>
        <p className="subtitle">{vehicle.make} {vehicle.model} — {vehicle.plate}</p>
      </div>
      <div className="form-container">
        <VehicleForm initialData={vehicle} onSubmit={onSubmit} submitLabel="Update Vehicle" />
      </div>
    </div>
  );
}
