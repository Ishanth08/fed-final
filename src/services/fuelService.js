// Fuel Tracking Service — logs fuel fill-ups per vehicle

const KEY = "vms_fuel_logs";
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const defaultLogs = [
  { id: 1, vehicleId: 1, date: "2024-06-01", liters: 40, costPerLiter: 102.5, totalCost: 4100, odometer: 45200, station: "HP Petrol Pump" },
  { id: 2, vehicleId: 2, date: "2024-06-03", liters: 35, costPerLiter: 94.0, totalCost: 3290, odometer: 32400, station: "Indian Oil" },
  { id: 3, vehicleId: 1, date: "2024-06-10", liters: 38, costPerLiter: 102.5, totalCost: 3895, odometer: 45800, station: "HP Petrol Pump" },
  { id: 4, vehicleId: 3, date: "2024-06-12", liters: 30, costPerLiter: 102.5, totalCost: 3075, odometer: 18500, station: "Reliance Fuel" },
  { id: 5, vehicleId: 4, date: "2024-06-15", liters: 45, costPerLiter: 94.0, totalCost: 4230, odometer: 62700, station: "BPCL Station" },
  { id: 6, vehicleId: 1, date: "2024-06-20", liters: 42, costPerLiter: 103.0, totalCost: 4326, odometer: 46400, station: "HP Petrol Pump" },
];

function getAll() {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : defaultLogs;
}
function saveAll(logs) {
  localStorage.setItem(KEY, JSON.stringify(logs));
}

export async function fetchFuelLogs() {
  await delay(400);
  return getAll();
}

export async function addFuelLog(log) {
  await delay(300);
  const all = getAll();
  const newLog = { ...log, id: Date.now() };
  saveAll([...all, newLog]);
  return newLog;
}

export async function deleteFuelLog(id) {
  await delay(300);
  saveAll(getAll().filter((l) => l.id !== id));
  return id;
}
