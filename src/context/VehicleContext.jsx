

import { createContext, useContext, useState, useEffect } from "react";
import { fetchVehicles, addVehicle, updateVehicle, deleteVehicle } from "../services/vehicleService";
import { fetchServiceHistory, addServiceRecord, deleteServiceRecord } from "../services/serviceHistoryService";
import { fetchFuelLogs, addFuelLog, deleteFuelLog } from "../services/fuelService";
import { fetchMaintenanceAlerts, addMaintenanceAlert, updateAlertStatus, deleteMaintenanceAlert } from "../services/maintenanceService";

const VehicleContext = createContext();

export function VehicleProvider({ children }) {
  const [vehicles, setVehicles] = useState([]);
  const [serviceHistory, setServiceHistory] = useState([]);
  const [fuelLogs, setFuelLogs] = useState([]);
  const [maintenanceAlerts, setMaintenanceAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Derived state
  const stats = {
    total: vehicles.length,
    available: vehicles.filter((v) => v.status === "Available").length,
    inService: vehicles.filter((v) => v.status === "In Service").length,
    unavailable: vehicles.filter((v) => v.status === "Unavailable").length,
    overdueAlerts: maintenanceAlerts.filter((a) => a.status === "Overdue").length,
    totalFuelCost: fuelLogs.reduce((sum, l) => sum + Number(l.totalCost), 0),
    totalServiceCost: serviceHistory.reduce((sum, s) => sum + Number(s.cost), 0),
  };

  const filteredVehicles = vehicles.filter((v) =>
    `${v.make} ${v.model} ${v.plate} ${v.status}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => { loadAll(); }, []);

  async function loadAll() {
    setLoading(true);
    const [v, s, f, m] = await Promise.all([
      fetchVehicles(), fetchServiceHistory(), fetchFuelLogs(), fetchMaintenanceAlerts()
    ]);
    setVehicles(v);
    setServiceHistory(s);
    setFuelLogs(f);
    setMaintenanceAlerts(m);
    setLoading(false);
  }

  // Vehicle CRUD
  async function handleAdd(vehicle) {
    const newV = await addVehicle(vehicle);
    setVehicles((prev) => [...prev, newV]);
  }
  async function handleUpdate(id, data) {
    const updated = await updateVehicle(id, data);
    setVehicles((prev) => prev.map((v) => (v.id === id ? updated : v)));
  }
  async function handleDelete(id) {
    await deleteVehicle(id);
    setVehicles((prev) => prev.filter((v) => v.id !== id));
  }

  // Service History
  async function handleAddService(record) {
    const newR = await addServiceRecord(record);
    setServiceHistory((prev) => [...prev, newR]);
  }
  async function handleDeleteService(id) {
    await deleteServiceRecord(id);
    setServiceHistory((prev) => prev.filter((r) => r.id !== id));
  }

  // Fuel Logs
  async function handleAddFuel(log) {
    const newL = await addFuelLog(log);
    setFuelLogs((prev) => [...prev, newL]);
  }
  async function handleDeleteFuel(id) {
    await deleteFuelLog(id);
    setFuelLogs((prev) => prev.filter((l) => l.id !== id));
  }

  // Maintenance Alerts
  async function handleAddAlert(alert) {
    const newA = await addMaintenanceAlert(alert);
    setMaintenanceAlerts((prev) => [...prev, newA]);
  }
  async function handleUpdateAlertStatus(id, status) {
    const updated = await updateAlertStatus(id, status);
    setMaintenanceAlerts((prev) => prev.map((a) => (a.id === id ? updated : a)));
  }
  async function handleDeleteAlert(id) {
    await deleteMaintenanceAlert(id);
    setMaintenanceAlerts((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <VehicleContext.Provider value={{
      vehicles, filteredVehicles, serviceHistory, fuelLogs, maintenanceAlerts,
      loading, stats, searchTerm, setSearchTerm,
      handleAdd, handleUpdate, handleDelete,
      handleAddService, handleDeleteService,
      handleAddFuel, handleDeleteFuel,
      handleAddAlert, handleUpdateAlertStatus, handleDeleteAlert,
    }}>
      {children}
    </VehicleContext.Provider>
  );
}

export function useVehicles() {
  return useContext(VehicleContext);
}
