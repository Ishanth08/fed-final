// Add Vehicle Page — uses VehicleForm, calls context to add

import { useNavigate } from "react-router-dom";
import { useVehicles } from "../context/VehicleContext";
import VehicleForm from "../components/VehicleForm";

export default function AddVehicle() {
  const { handleAdd } = useVehicles();
  const navigate = useNavigate();

  async function onSubmit(formData) {
    await handleAdd(formData);
    navigate("/vehicles");
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Add New Vehicle</h1>
      </div>
      <div className="form-container">
        <VehicleForm onSubmit={onSubmit} submitLabel="Add Vehicle" />
      </div>
    </div>
  );
}
